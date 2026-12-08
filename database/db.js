import { open } from "sqlite";
import sqlite3 from "sqlite3";

const dbPromise = open({
    filename: "./database/lar_de_patas.db",
    driver: sqlite3.Database
});

export { dbPromise };