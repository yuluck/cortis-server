const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors()); 

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // 모든 폰과 디스플레이 화면의 접속을 허용
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('클라이언트 접속됨:', socket.id);

    // 모바일/패드에서 데이터를 보냈을 때 수신
    socket.on('send_block', (data) => {
        console.log('데이터 수신:', data);
        // 접속된 LED 화면으로 데이터를 그대로 토스!
        io.emit('receive_block', data); 
    });

    socket.on('disconnect', () => {
        console.log('접속 종료:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
});
