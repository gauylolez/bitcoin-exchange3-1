import { useState } from 'react';
import api from '../api';

export default function Register({ setUser, goLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const register = async () => {
    const res = await api.post('/auth/register', { username, password });
    if (res.data.id) setUser(res.data);
    else alert(res.data);
  };

  return (
    <div style={box}>
      <h2>회원가입</h2>
      <input placeholder="아이디" onChange={e => setUsername(e.target.value)} />
      <input placeholder="비밀번호" type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={register}>가입하기</button>
      <p onClick={goLogin} style={{ cursor:'pointer', color:'skyblue' }}>
        로그인으로 돌아가기
      </p>
    </div>
  );
}

const box = { height:'100vh', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', background:'#111', color:'white' };
