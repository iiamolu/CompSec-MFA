import { dbPromise } from './database.js';

export async function getAll(){
    const db = await dbPromise
    return await db.get(`SELECT * FROM users`)
}

export async function getUserByUsername(username) {
    const db = await dbPromise;
    return await db.get(`SELECT * FROM users WHERE username = ?`, [username]);
}

export async function createUser(username, passwordHash) {
    const db = await dbPromise;
    const result = await db.run(
        `INSERT INTO users (username, password_hash) VALUES (?, ?)`,
        [username, passwordHash]
    );
    return result.lastID;
}

export async function saveLoginChallenge(userId, encryptedSecretKey, tempIdentifier, expiresAt) {
    const db = await dbPromise;
    await db.run(
        `UPDATE users
         SET encrypted_secret_key = ?, temp_identifier = ?, temp_expires_at = ?
         WHERE id = ?`,
        [encryptedSecretKey, tempIdentifier, expiresAt, userId]
    );
}

export async function grantTempId(userId, tempIdentifier, expiresAt) {
    const db = await dbPromise;
    await db.run(
        `UPDATE users
         SET temp_identifier = ?, temp_expires_at = ?
         WHERE id = ?`,
        [tempIdentifier, expiresAt, userId]
    );
}

export async function getUserByTempId(tempIdentifier) {
    const db = await dbPromise;
    return await db.get(
        `SELECT * FROM users WHERE temp_identifier = ? AND temp_expires_at > ?`,
        [tempIdentifier, Date.now()]
    );
}

export async function createSession(userId, sessionToken, expiresAt, timestep) {
    const db = await dbPromise;
    await db.run(
        `INSERT INTO sessions (session_token, user_id, expires_at) VALUES (?, ?, ?)`,
        [sessionToken, userId, expiresAt]
    );
    await db.run(
        `UPDATE users SET temp_identifier = NULL, last_used_timestep = ? WHERE id = ?`,
        [timestep, userId]
    );
}