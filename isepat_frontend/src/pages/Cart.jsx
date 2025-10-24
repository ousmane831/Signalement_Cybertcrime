import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'

export default function Cart() {
  const [cart, setCart] = useState([])
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const c = JSON.parse(localStorage.getItem('cart') || '[]')
    setCart(c)
  }, [])

  const total = useMemo(() => cart.reduce((sum, p) => sum + Number(p.price), 0), [cart])

  const remove = (id) => {
    const next = cart.filter((p) => p.id !== id)
    setCart(next)
    localStorage.setItem('cart', JSON.stringify(next))
  }

  const goPay = () => {
    const department = location.state?.department || (cart[0]?.department) || 'Informatique'
    navigate('/payment', { state: { department, total, productIds: cart.map(p => p.id), products: cart } })
  }

  return (
    <div>
      <h2 style={{ color: '#8B4513' }}>Panier</h2>
      {cart.length === 0 ? <p>Votre panier est vide.</p> : (
        <>
          <ul>
            {cart.map((p) => (
              <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                <span>{p.name} - {Number(p.price).toLocaleString()} FCFA</span>
                <button onClick={() => remove(p.id)} style={btnAlt}>Retirer</button>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 12, fontWeight: 'bold' }}>Total: {total.toLocaleString()} FCFA</div>
          <button style={{ ...btn, marginTop: 12 }} onClick={goPay}>Passer la commande</button>
        </>
      )}
      <div style={{ marginTop: 12 }}>
        <Link to="/">Retour à l'accueil</Link>
      </div>
    </div>
  )
}

const btn = { background: '#8B4513', color: '#fff', padding: '8px 12px', borderRadius: 8 }
const btnAlt = { background: '#eee', color: '#333', padding: '6px 10px', borderRadius: 6 }
