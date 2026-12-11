import mysql from 'mysql2/promise'


export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: process.env.DB_PASSWORD,
  database: 'mfa',
})

export async function initDB(){
    await pool.query(`
        create table if not exists users (
            username varchar(100) primary key not null,
            password varchar(100) not null,
            salt varchar(100) not null
        );
    `   )
    
    await pool.query(`
        create table if not exists secrets (
            username varchar(100) primary key not null,
            secret varchar(100) not null,
            temp_id varchar(100)
        );
    `)
}
