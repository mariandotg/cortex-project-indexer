// __tests__/fixtures/sample.ts

export class UserService {
    // Función sencilla de ejemplo
    public constructor(private dbName: string) {
      console.log(`Using DB: ${this.dbName}`);
    }
  
    /**
     * Obtiene un usuario por ID
     */
    public async getUser(id: number): Promise<string> {
      if (id < 0) {
        throw new Error("Invalid ID");
      }
      const data = await fetch(`/user/${id}`);
      return data.text();
    }
  }