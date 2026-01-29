import { useState } from 'react';
import api from '../api';


export default function OrderForm({ user, coin, price }) {
const [amount, setAmount] = useState('');
const order = type => api.post('/trade/order', { user_id: user.id, coin, type, price, amount });
return (
<div>
<input placeholder='수량' onChange={e => setAmount(e.target.value)} />
<button onClick={() => order('buy')}>매수</button>
<button onClick={() => order('sell')}>매도</button>
</div>
);
}