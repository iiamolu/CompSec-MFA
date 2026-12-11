import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'mfa.db');
const schemaPath = path.join(__dirname, 'schema.sql');

export const dbPromise = open({
    filename: dbPath,
    driver: sqlite3.Database
}).then(async (db) => {
    const schema = fs.readFileSync(schemaPath, 'utf8');
    await db.exec(schema);
    console.log('SQLite database initialized at:', dbPath);
    return db;
});