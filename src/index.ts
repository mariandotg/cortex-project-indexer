import path from "path";
import CodeParser from "./core/CodeParser";
import { CodeChunk } from "./core/types";

const parser = new CodeParser();
let chunks: CodeChunk[] = [];

async function main() {
    await parser.initialize();
    chunks = parser.parseFile(path.join(__dirname, '../../bin', 'sample.ts'));
    console.log(chunks);
}

main();
console.log(chunks);