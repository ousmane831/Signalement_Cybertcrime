import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export default function ProductList() {
  const { department } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    axios.get(`${API_BASE}/products/${department}/`).then((res) => {
      setProducts(res.data)
    }).finally(() => setLoading(false))
  }, [department])

  const addToCart = (product) => {
    const existing = JSON.parse(localStorage.getItem('cart') || '[]')
    existing.push(product)
    localStorage.setItem('cart', JSON.stringify(existing))
    alert('Produit ajouté au panier')
  }

  const goCart = () => navigate('/cart', { state: { department } })

  return (
    <div>
      <h2 style={{ color: '#8B4513' }}>Produits - {department}</h2>
      {loading ? <p>Chargement...</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
          {products.map((p) => (
            <div key={p.id} style={card}>
              <div style={{ fontWeight: 'bold' }}>{p.name}</div>
              <div style={{ margin: '8px 0' }}>{Number(p.price).toLocaleString()} FCFA</div>
              <button style={btn} onClick={() => addToCart(p)}>Commander</button>
            </div>
          ))}
        </div>
      )}
      <div style={{ marginTop: 20 }}>
        <button style={btn} onClick={goCart}>Voir le panier</button>
        <Link to="/" style={{ marginLeft: 12 }}>Retour</Link>
      </div>
    </div>
  )
}

const card = { border: '1px solid #eee', padding: 16, borderRadius: 8, background: '#fff' }
const btn = { background: '#8B4513', color: '#fff', padding: '8px 12px', borderRadius: 8 }
