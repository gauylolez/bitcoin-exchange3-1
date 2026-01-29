import { useEffect, useState } from 'react';
import api from '../api';
export default function History({ user }) {
const [h, setH] = useState([]);
useEffect(() => { api.get('/trade/history/' + user.id).then(r => setH(r.data)); }, []);
return <div>{h.map(t => <div key={t.id}>{t.coin} {t.type} {t.amount}</div>)}</div>;
}