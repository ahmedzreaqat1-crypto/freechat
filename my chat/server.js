const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// تحديد المجلد الفولدر الذي يحتوي على واجهة الشات
app.use(express.static(path.join(__dirname, 'public')));

// إدارة الاتصالات (Connections)
io.on('connection', (socket) => {
    console.log('مستخدم جديد اتصل بالشات');

    // استقبال الرسالة من مستخدم وإرسالها للجميع
    socket.on('chatMessage', (data) => {
        // نصيحة أمنية: تنظيف النص لمنع هجمات XSS
        const cleanMessage = data.msg.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        
        io.emit('message', {
            user: data.user,
            msg: cleanMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
    });

    socket.on('disconnect', () => {
        console.log('مستخدم غادر الشات');
    });
});

// تشغيل السيرفر على البورت المحدد من المنصة أو 3000 محلياً
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`السيرفر يعمل على بورت ${PORT}`);
});