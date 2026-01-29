import { useState } from 'react';
import api from '../api';

export default function Login({ setUser, goRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    const res = await api.post('/auth/login', { username, password });
    if (res.data.id) setUser(res.data);
    else alert(res.data);
  };

  return (
    <div style={box}>
      <h2>로그인</h2>
      <input placeholder="아이디" onChange={e => setUsername(e.target.value)} />
      <input placeholder="비밀번호" type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>로그인</button>
      <p onClick={goRegister} style={{ cursor:'pointer', color:'skyblue' }}>
        회원가입
      </p>
    </div>
  );
}

const box = { height:'100vh', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', background:'#111', color:'white' };