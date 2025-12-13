import { type User, type InsertUser, type Medicine, type InsertMedicine } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createMedicine(medicine: InsertMedicine): Promise<Medicine>;
  getMedicines(userId: string): Promise<Medicine[]>;
  deleteMedicine(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private medicines: Map<string, Medicine>;

  constructor() {
    this.users = new Map();
    this.medicines = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, role: insertUser.role ?? "user" };
    this.users.set(id, user); // Update schema.ts to include role in `User` type if inferred correctly
    return user;
  }

  async createMedicine(insertMedicine: InsertMedicine): Promise<Medicine> {
    const id = randomUUID();
    const medicine: Medicine = { ...insertMedicine, id };
    this.medicines.set(id, medicine);
    return medicine;
  }

  async getMedicines(userId: string): Promise<Medicine[]> {
    return Array.from(this.medicines.values()).filter(
      (med) => med.userId === userId
    );
  }

  async deleteMedicine(id: string): Promise<void> {
    this.medicines.delete(id);
  }
}

export const storage = new MemStorage();
