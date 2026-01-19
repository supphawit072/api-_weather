// ไฟล์: routes/app/v1/index.js

var express = require("express");
var router = express.Router();

// --- แก้ไขตรงนี้ ---
// เดิม: require('/controller')  <-- ผิด (ไม่มีจุด)
// ใหม่: require('./controller') <-- ถูก (มีจุด)
var controller = require("/controller");
// -----------------

router.get("/weather", controller.getBangkokWeather);

module.exports = router;
