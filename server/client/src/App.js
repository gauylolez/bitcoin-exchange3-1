import { useState } from 'react';
import Trade from './pages/Trade';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('login');

  if (user) return <Trade user={user} />;

  return page === 'login'
    ? <Login setUser={setUser} goRegister={() => setPage('register')} />
    : <Register setUser={setUser} goLogin={() => setPage('login')} />;
}

export default App;
