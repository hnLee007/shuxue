import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      height: '100%', background: '#f8f9fa',
    }}>
      <h1 style={{ fontSize: '48px', color: '#888', marginBottom: '16px' }}>404</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '24px' }}>页面不存在</p>
      <button
        onClick={() => navigate('/')}
        style={{
          padding: '12px 24px', fontSize: '16px', borderRadius: '8px',
          border: 'none', background: '#667eea', color: '#fff', cursor: 'pointer',
        }}
      >
        返回主页
      </button>
    </div>
  );
}