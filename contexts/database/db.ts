import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("db.db");

export const init = async () => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY NOT NULL,
      username TEXT NOT NULL,
      password TEXT NOT NULL
    );
  `);
};

export const addUser = async (username: string, password: string) => {
  await db.runAsync("INSERT INTO users (username, password) VALUES (?, ?)", [
    username,
    password,
  ]);
};

export const fetchUser = async (username: string, password: string) => {
  return await db.getAllAsync(
    "SELECT * FROM users WHERE username = ? AND password = ?",
    [username, password]
  );
};
