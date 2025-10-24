import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ color: '#8B4513' }}>Bienvenue à ISEP-AT 🛍️</h1>
      <p>Choisissez un département</p>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 24 }}>
        <Link to="/products/Informatique" style={btnStyle}>Informatique</Link>
        <Link to="/products/Automobile" style={btnStyle}>Automobile</Link>
      </div>
    </div>
  )
}

const btnStyle = {
  background: '#8B4513',
  color: '#fff',
  padding: '12px 20px',
  borderRadius: 8,
}
