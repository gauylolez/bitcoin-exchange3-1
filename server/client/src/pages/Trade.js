import Chart from '../components/Chart';
import OrderForm from '../components/OrderForm';
import Wallet from '../components/Wallet';
import History from '../components/History';
import { useState } from 'react';


export default function Trade({ user }) {
const [coin, setCoin] = useState('BTC');
const [price, setPrice] = useState(0);


return (
<div style={{ background: '#111', color: 'white' }}>
<select onChange={e => setCoin(e.target.value)}>
<option>BTC</option>
<option>ETH</option>
</select>
<Chart coin={coin} setPrice={setPrice} />
<OrderForm user={user} coin={coin} price={price} />
<Wallet user={user} />
<History user={user} />
</div>
);
}