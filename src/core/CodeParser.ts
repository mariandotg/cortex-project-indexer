import * as fs from 'fs';
import {Parser, Language, Tree } from "web-tree-sitter";
import { CodeChunk } from "./types";

class CodeParser {
    private parser: any | null = null;
    private isInitialized: boolean = false;
    private language: Language | null = null;
    private tree: Tree | null = null;
    /**
     * Initialize the parser asynchronously
     */
    async initialize(): Promise<void> {
        if (this.isInitialized) return;
        // Initialize web-tree-sitter
        await Parser.init();
        this.parser = new Parser();
        
        // Load the TypeScript language
        const TypeScript = await Language.load('./wasm/tree-sitter-typescript.wasm');
        this.parser.setLanguage(TypeScript);
        
        this.isInitialized = true;
    }

    /**
     * Ensure parser is initialized before use
     */
    private ensureInitialized(): void {
        if (!this.parser || !this.isInitialized) {
            throw new Error('Parser not initialized. Call initialize() first.');
        }
    }

    parse(code: string): Tree {
        this.ensureInitialized();
        return this.parser.parse(code);
    }

    /**
     * Lee un archivo, genera su AST y extrae fragmentos lógicos.
     * @param filePath La ruta al archivo de código a parsear.
     * @returns Un array de objetos CodeChunk.
     */
    public parseFile(filePath: string): CodeChunk[] {
        this.ensureInitialized();
        
        // 1. Leer el archivo
        const codeContent = fs.readFileSync(filePath, 'utf8');
        // 2. Generar el AST
        const tree = this.parser.parse(codeContent);
        // 3. Extraer los fragmentos lógicos
        return this.extractCodeChunks(filePath, codeContent, tree.rootNode);
    }
/**
 * Recorre el AST para identificar y extraer bloques lógicos (ej. funciones, clases).
 * @param filePath Ruta del archivo.
 * @param codeContent Contenido completo del código.
 * @param root El nodo raíz del AST.
 * @returns Array de CodeChunk.
 */
private extractCodeChunks(filePath: string, codeContent: string, root: any): CodeChunk[] {
    const chunks: CodeChunk[] = [];
    const targetNodes = ['function_declaration', 'method_definition', 'class_declaration', 'interface_declaration'];

    // Recursive function to traverse the entire tree
    const traverse = (node: any) => {
        // Check if current node is a target node
        if (targetNodes.includes(node.type)) {
            const content = node.text;

            const functionNode = node.childForFieldName('name');
            const functionName = functionNode ? functionNode.text : null;

            const startLine = node.startPosition.row + 1;
            const endLine = node.endPosition.row + 1;

            chunks.push({
                content: content,
                metadata: {
                    filePath,
                    functionName,
                    startLine,
                    endLine,
                },
            });
        }

        // Recursively traverse all children
        for (const child of node.children || []) {
            traverse(child);
        }
    };

    // Start traversal from root
    traverse(root);
    
    return chunks;
}
}

export default CodeParser;