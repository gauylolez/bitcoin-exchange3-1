const router = require('express').Router();
const db = require('../db');

// 회원가입
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  db.get("SELECT * FROM users WHERE username=?", [username], (e, row) => {
    if (row) return res.send("이미 존재하는 아이디");

    db.run("INSERT INTO users(username,password) VALUES(?,?)",
      [username, password],
      function () {
        res.json({ id: this.lastID, username, balance: 1000000 });
      }
    );
  });
});

// 로그인
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.get("SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (e, row) => {
      if (!row) return res.send("아이디 또는 비번 틀림");
      res.json(row);
    });
});

module.exports = router;

