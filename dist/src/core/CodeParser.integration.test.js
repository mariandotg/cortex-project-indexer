"use strict";
// src/core/CodeParser.integration.test.ts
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CodeParser_1 = __importDefault(require("./CodeParser"));
const path = __importStar(require("path"));
const TEST_FILE_PATH = path.join(__dirname, '..', 'bin', 'sample.ts');
describe('CodeParser - Integración con Archivo TS', () => {
    let parser;
    beforeAll(async () => {
        parser = new CodeParser_1.default();
        await parser.initialize(); // Add this async initialization
    });
    it('✅ debe extraer correctamente los chunks de un archivo .ts, incluyendo líneas y nombres', () => {
        const chunks = parser.parseFile(TEST_FILE_PATH);
        expect(chunks.length).toBeGreaterThanOrEqual(2);
        const getUserChunk = chunks.find(c => c.metadata.functionName === 'getUser');
        expect(getUserChunk).toBeDefined();
        if (getUserChunk) {
            expect(getUserChunk.metadata.filePath).toContain('sample.ts');
            expect(getUserChunk.metadata.functionName).toBe('getUser');
            expect(getUserChunk.metadata.startLine).toBe(10);
            expect(getUserChunk.metadata.endLine).toBe(16);
            expect(getUserChunk.content).toContain('throw new Error("Invalid ID");');
            expect(getUserChunk.content).toContain('return data.text()');
        }
    });
    it('✅ debe extraer correctamente el chunk del constructor', () => {
        const chunks = parser.parseFile(TEST_FILE_PATH);
        const constructorChunk = chunks.find(c => c.metadata.functionName === 'constructor');
        expect(constructorChunk).toBeDefined();
        if (constructorChunk) {
            expect(constructorChunk.metadata.startLine).toBe(4);
            expect(constructorChunk.metadata.endLine).toBe(6);
        }
    });
});
