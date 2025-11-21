"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const CodeParser_1 = __importDefault(require("./core/CodeParser"));
const parser = new CodeParser_1.default();
let chunks = [];
async function main() {
    await parser.initialize();
    chunks = parser.parseFile(path_1.default.join(__dirname, '../../bin', 'sample.ts'));
    console.log(chunks);
}
main();
console.log(chunks);
