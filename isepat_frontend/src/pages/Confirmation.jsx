import { Link } from 'react-router-dom'

export default function Confirmation() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h2>✅ Votre commande a été envoyée sur WhatsApp.</h2>
      <Link to="/" style={btn}>Retour à l’accueil</Link>
    </div>
  )
}

const btn = { display: 'inline-block', marginTop: 16, background: '#8B4513', color: '#fff', padding: '10px 14px', borderRadius: 8 }
