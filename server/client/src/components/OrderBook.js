import { useEffect, useState } from 'react';

export default function OrderBook() {
  const [sellOrders, setSellOrders] = useState([]);
  const [buyOrders, setBuyOrders] = useState([]);

  useEffect(() => {
    // 가짜 호가 데이터 생성 (실제 거래소 느낌용)
    const sells = Array.from({ length: 7 }, () =>
      (50000000 + Math.random() * 500000).toFixed(0)
    );
    const buys = Array.from({ length: 7 }, () =>
      (50000000 - Math.random() * 500000).toFixed(0)
    );

    setSellOrders(sells.sort((a, b) => b - a));
    setBuyOrders(buys.sort((a, b) => b - a));
  }, []);

  return (
    <div style={{
      background: '#1a1a1a',
      padding: '10px',
      borderRadius: '8px',
      marginBottom: '10px'
    }}>
      <h3 style={{ color: 'white', marginBottom: '10px' }}>호가창</h3>

      {/* 매도 */}
      {sellOrders.map((price, i) => (
        <div key={i} style={{
          color: '#ff4d4f',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <span>매도</span>
          <span>{price}원</span>
        </div>
      ))}

      <hr style={{ borderColor: '#333' }} />

      {/* 매수 */}
      {buyOrders.map((price, i) => (
        <div key={i} style={{
          color: '#52c41a',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <span>매수</span>
          <span>{price}원</span>
        </div>
      ))}
    </div>
  );
}
