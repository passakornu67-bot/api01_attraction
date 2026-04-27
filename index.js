const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const attractionRoutes = require('./routes/attractions');

app.use(cors()); // เปิดใช้งาน CORS สำหรับทุก Origin
app.use(express.json()); // ให้ส่งข้อมูลเป็น JSON

app.get('/', (req, res) => {
    res.send('Welcome to Attraction API');
});

// เรียกใช้งาน Route สำหรับ attractions
app.use('/api/attractions', attractionRoutes);

const PORT = process.env.PORT || 3333;

// start server เฉพาะเมื่อไม่ใช่ production (สำหรับการ Deploy บน Vercel)
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;