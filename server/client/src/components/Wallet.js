import api from '../api';
export default function Wallet({ user }) {
const deposit = () => api.post('/wallet/deposit', { id: user.id, amount: 100000 });
const withdraw = () => api.post('/wallet/withdraw', { id: user.id, amount: 100000 });
return <div><button onClick={deposit}>입금</button><button onClick={withdraw}>출금</button></div>;
}