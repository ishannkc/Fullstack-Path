import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'

async function createTable() {

/*
Challenge:

1. Debug this code so a new table 'users' is created.
   Check you have been successful with logTable.js.

*/ 

      const db = await open({
            filename: path.join('database.db'),
            driver: sqlite3.Database
      }) 
 
      await db.exec(`
            CREATE TABLE users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE NOT NULL,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
      `)

      await db.close()
      console.log('table created')
}

// createTable() 

async function createProducts(){
      
      const db = await open({
            filename: path.join('database.db'),
            driver: sqlite3.Database
      }) 
 
      await db.exec(`
            CREATE TABLE IF NOT EXISTS products(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        artist TEXT NOT NULL,
        price FLOAT NOT NULL,
        image TEXT NOT NULL,
        year INTEGER,
        genre TEXT,
        stock INTEGER
        );
      `)

      await db.close()
      console.log('table created')
}
// createProducts()

async function createCartItems(){
      const db = await open({
            filename: path.join('database.db'),
            driver: sqlite3.Database
      }) 
 
      await db.exec(`
            CREATE TABLE IF NOT EXISTS cart_items(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL DEFAULT 1,
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
            );
      `)

      await db.close()
      console.log('table created')
}

createCartItems()
