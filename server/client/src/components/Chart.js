import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';
import socket from '../socket';


export default function Chart({ coin }) {
const [prices, setPrices] = useState([]);
useEffect(() => {
socket.on('priceUpdate', data => {
setPrices(p => [...p.slice(-20), data[coin]]);
});
}, [coin]);


return <Line data={{ labels: prices.map((_, i) => i), datasets: [{ data: prices, borderColor: 'lime' }] }} />;
}