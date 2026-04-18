import { randomUUIDv7 } from "bun";
import sqlite3 from "sqlite3";

const db = new sqlite3.Database("app.db");

const user = {
  id: randomUUIDv7(),
  name: "John Doe",
  email: "john.doe@example.com"
}

export const userInterface = {
  async create(): Promise<void> {
    db.run(
      "INSERT INTO users (id, name, email) VALUES (?, ?, ?)",
      [user.id, user.name, user.email],
      (err) => {
        if (err) {
          console.error("Error inserting user:", err);
        } else {
          console.log("User inserted successfully");
        }
      }
    );
  },

  async get(userId: string): Promise<void> {
    db.get(
      "SELECT * FROM users WHERE id = ?",
      [userId],
      (err, row) => {
        if (err) {
          console.error("Error fetching user:", err);
        } else {
          console.log("User fetched successfully:", row);
        }
      }
    );
  }
}