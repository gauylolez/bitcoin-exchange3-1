const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./exchange.db');


db.serialize(() => {
db.run(`CREATE TABLE IF NOT EXISTS users(
id INTEGER PRIMARY KEY,
username TEXT,
password TEXT,
balance REAL DEFAULT 1000000
)`);


db.run(`CREATE TABLE IF NOT EXISTS trades(
id INTEGER PRIMARY KEY,
user_id INTEGER,
coin TEXT,
type TEXT,
price REAL,
amount REAL,
time TEXT
)`);
});


module.exports = db;
