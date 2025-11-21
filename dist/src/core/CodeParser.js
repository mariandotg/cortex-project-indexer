"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const web_tree_sitter_1 = require("web-tree-sitter");
class CodeParser {
    constructor() {
        this.parser = null;
        this.isInitialized = false;
        this.language = null;
        this.tree = null;
    }
    /**
     * Initialize the parser asynchronously
     */
    async initialize() {
        if (this.isInitialized)
            return;
        // Initialize web-tree-sitter
        await web_tree_sitter_1.Parser.init();
        this.parser = new web_tree_sitter_1.Parser();
        // Load the TypeScript language
        const TypeScript = await web_tree_sitter_1.Language.load('./wasm/tree-sitter-typescript.wasm');
        this.parser.setLanguage(TypeScript);
        this.isInitialized = true;
    }
    /**
     * Ensure parser is initialized before use
     */
    ensureInitialized() {
        if (!this.parser || !this.isInitialized) {
            throw new Error('Parser not initialized. Call initialize() first.');
        }
    }
    parse(code) {
        this.ensureInitialized();
        return this.parser.parse(code);
    }
    /**
     * Lee un archivo, genera su AST y extrae fragmentos lógicos.
     * @param filePath La ruta al archivo de código a parsear.
     * @returns Un array de objetos CodeChunk.
     */
    parseFile(filePath) {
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
    extractCodeChunks(filePath, codeContent, root) {
        const chunks = [];
        const targetNodes = ['function_declaration', 'method_definition', 'class_declaration', 'interface_declaration'];
        // Recursive function to traverse the entire tree
        const traverse = (node) => {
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
exports.default = CodeParser;
