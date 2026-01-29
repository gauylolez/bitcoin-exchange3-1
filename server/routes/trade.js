const router = require('express').Router();
const db = require('../db');


router.post('/order', (req, res) => {
const { user_id, coin, type, price, amount } = req.body;
const cost = price * amount;


db.get("SELECT balance FROM users WHERE id=?", [user_id], (e, row) => {
if (type === 'buy' && row.balance < cost) return res.send('잔고 부족');
const newBal = type === 'buy' ? row.balance - cost : row.balance + cost;
db.run("UPDATE users SET balance=? WHERE id=?", [newBal, user_id]);
db.run("INSERT INTO trades(user_id,coin,type,price,amount,time) VALUES(?,?,?,?,?,?)",
[user_id, coin, type, price, amount, new Date().toISOString()]);
res.send('체결 완료');
});
});


router.get('/history/:id', (req, res) => {
db.all("SELECT * FROM trades WHERE user_id=?", [req.params.id], (e, row) => res.json(row));
});
module.exports = router;