import { useParams, useNavigate } from 'react-router-dom';

export default function LevelPage() {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', height: '100%', background: '#f8f9fa',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '12px 16px', background: '#fff', borderBottom: '1px solid #e0e0e0',
      }}>
        <button
          onClick={() => navigate('/')}
          style={{ padding: '8px 12px', border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}
        >
          ← 返回
        </button>
        <span style={{ fontSize: '18px', fontWeight: 600 }}>{levelId}</span>
        <span style={{ width: '50px' }} />
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: '#888', fontSize: '16px' }}>
          Canvas 引擎渲染区域 - 关卡 {levelId}
        </p>
      </div>
    </div>
  );
}