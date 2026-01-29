const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// ================= 기본 설정 =================
app.use(cors());
app.use(express.json());

// ================= MongoDB 연결 =================
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB 연결 성공"))
  .catch(err => console.log("❌ DB 연결 실패:", err));

// ================= API 라우터 =================
app.use("/api/auth", require("./routes/auth"));      // 로그인/회원가입
app.use("/api/trade", require("./routes/trade"));    // 거래
app.use("/api/wallet", require("./routes/wallet"));  // 지갑

// 서버 상태 확인용
app.get("/api/test", (req, res) => {
  res.json({ message: "API 정상 작동 중 🚀" });
});

// ================= 프론트엔드 제공 =================
app.use(express.static(path.join(__dirname, "client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client/build/index.html"));
});

// ================= 서버 실행 =================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});
