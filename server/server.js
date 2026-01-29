const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const app = express();


app.use(cors());
app.use(express.json());


app.use('/auth', require('./routes/auth'));
app.use('/wallet', require('./routes/wallet'));
app.use('/trade', require('./routes/trade'));


const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });


let prices = { BTC: 50000000, ETH: 3000000 };


setInterval(() => {
for (let c in prices) {
prices[c] += (Math.random() - 0.5) * 100000;
}
io.emit('priceUpdate', prices);
}, 2000);


server.listen(5000, () => console.log('Server 5000 running'));

