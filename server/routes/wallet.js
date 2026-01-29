const router = require('express').Router();
const db = require('../db');


router.post('/deposit', (req, res) => {
db.run("UPDATE users SET balance=balance+? WHERE id=?", [req.body.amount, req.body.id]);
res.send('입금 완료');
});


router.post('/withdraw', (req, res) => {
db.run("UPDATE users SET balance=balance-? WHERE id=?", [req.body.amount, req.body.id]);
res.send('출금 완료');
});
module.exports = router;
