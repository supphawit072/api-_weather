const axios = require("axios");
// แนะนำให้เก็บ API Key ไว้ในไฟล์ .env เพื่อความปลอดภัย
// แต่ถ้าทดสอบเบื้องต้น สามารถใส่ string ตรงนี้ได้เลย
const API_KEY = process.env.OPENWEATHER_API_KEY || "ใส่_API_KEY_ของคุณที่นี่";

const getBangkokWeather = async (req, res) => {
  try {
    // กำหนด URL และ Parameter ตามที่คุณต้องการ
    const baseUrl = "https://api.openweathermap.org/data/2.5/forecast";
    const params = {
      lat: "13.7563",
      lon: "100.5018",
      units: "metric",
      lang: "th",
      appid: API_KEY,
    };

    // ยิง Request ไปยัง OpenWeatherMap
    const response = await axios.get(baseUrl, { params });

    // ส่งข้อมูลกลับไปยัง Client (Frontend)
    return res.status(200).json({
      success: true,
      data: response.data,
    });
  } catch (error) {
    console.error("Error fetching weather:", error.message);

    // จัดการ Error กรณี API Key ผิด หรือ Server ปลายทางมีปัญหา
    return res.status(500).json({
      success: false,
      message: "ไม่สามารถดึงข้อมูลสภาพอากาศได้",
      error: error.response ? error.response.data : error.message,
    });
  }
};

module.exports = {
  getBangkokWeather,
};
