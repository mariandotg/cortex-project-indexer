/**
 * Define la estructura de un fragmento de código (CodeChunk) con metadatos enriquecidos.
 * Este será el resultado final del parseo.
 */
export interface CodeChunk {
    /** El contenido de texto real del fragmento de código (ej. una función completa). */
    content: string;
    /** Metadatos asociados al fragmento para la indexación y referencia. */
    metadata: {
      /** Ruta del archivo de código fuente. */
      filePath: string;
      /** Nombre de la función, clase, o bloque lógico contenedor (si es aplicable). */
      functionName: string | null;
      /** Número de línea de inicio del fragmento (1-based). */
      startLine: number;
      /** Número de línea de fin del fragmento (1-based). */
      endLine: number;
      // Puedes añadir más: 'type' (ej. 'function', 'class', 'comment'), 'language', etc.
    };
  }