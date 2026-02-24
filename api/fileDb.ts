import { promises as fs } from 'fs';
import path from 'path';

const filePath = path.join(__dirname, 'db.json');

let data: any[] = [];

const fileDb = {
  async init() {
    try {
      const fileContent = await fs.readFile(filePath);
      data = JSON.parse(fileContent.toString());
    } catch {
      data = [];
      await fs.writeFile(filePath, JSON.stringify(data));
    }
  },

  async getMessages() {
    return data;
  },

  async addMessage(message: any) {
    data.push(message);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  }
};

export default fileDb;