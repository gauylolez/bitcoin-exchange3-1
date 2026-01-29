const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// ✅ 기본 설정
app.use(cors());
app.use(express.json());

// ✅ MongoDB 연결 (Render 환경변수 사용)
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB 연결 성공"))
  .catch(err => console.log("❌ DB 연결 실패:", err));


// ✅ API 테스트
app.get("/api/test", (req, res) => {
  res.json({ message: "API 정상 작동 중" });
});


// ✅ React build 폴더를 정적파일로 제공
app.use(express.static(path.join(__dirname, "../client/build")));


// ✅ React 라우팅 처리 (SPA 필수)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/build/index.html"));
});


// ✅ 서버 실행
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});
