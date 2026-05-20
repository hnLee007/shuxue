import { useNavigate } from 'react-router-dom';

const DEMO_LEVELS = ['G1_U1_L1', 'G1_U1_L2', 'G1_U2_L1'];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      height: '100%', padding: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    }}>
      <h1 style={{ color: '#fff', fontSize: '32px', marginBottom: '40px' }}>数理世界大冒险</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '280px' }}>
        {DEMO_LEVELS.map(id => (
          <button
            key={id}
            onClick={() => navigate(`/level/${id}`)}
            style={{
              padding: '16px 24px', fontSize: '18px', borderRadius: '12px',
              border: 'none', background: 'rgba(255,255,255,0.9)', cursor: 'pointer',
            }}
          >
            关卡 {id}
          </button>
        ))}
      </div>
    </div>
  );
}