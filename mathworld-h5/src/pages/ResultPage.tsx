import { useParams, useNavigate } from 'react-router-dom';

export default function ResultPage() {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      height: '100%', padding: '20px', background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    }}>
      <h1 style={{ color: '#fff', fontSize: '28px', marginBottom: '16px' }}>🎉 关卡完成！</h1>
      <p style={{ color: '#fff', fontSize: '18px', marginBottom: '8px' }}>关卡：{levelId}</p>
      <p style={{ color: '#fff', fontSize: '48px', marginBottom: '24px' }}>⭐⭐⭐</p>
      <div style={{ display: 'flex', gap: '16px' }}>
        <button
          onClick={() => navigate(`/level/${levelId}`)}
          style={{
            padding: '12px 24px', fontSize: '16px', borderRadius: '8px',
            border: 'none', background: '#fff', cursor: 'pointer',
          }}
        >
          再玩一次
        </button>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '12px 24px', fontSize: '16px', borderRadius: '8px',
            border: 'none', background: '#fff', cursor: 'pointer',
          }}
        >
          返回主页
        </button>
      </div>
    </div>
  );
}