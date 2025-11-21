// src/core/CodeParser.integration.test.ts

import CodeParser from './CodeParser';
import * as path from 'path';

const TEST_FILE_PATH = path.join(__dirname, '..', 'bin', 'sample.ts');

describe('CodeParser - Integración con Archivo TS', () => {
  let parser: CodeParser;

  beforeAll(async () => {
    parser = new CodeParser();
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