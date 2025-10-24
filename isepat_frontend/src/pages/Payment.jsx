import { useLocation, useNavigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export default function Payment() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [clientName, setClientName] = useState('')
  const [clientPhone, setClientPhone] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('Livraison')

  const department = state?.department || 'Informatique'
  const productIds = state?.productIds || []
  const products = state?.products || []
  const total = useMemo(() => state?.total || products.reduce((s,p)=>s+Number(p.price),0), [state, products])

  const order = async () => {
    try {
      const payload = {
        client_name: clientName,
        client_phone: clientPhone,
        department,
        payment_method: paymentMethod,
        products: productIds,
        total,
      }
      const res = await axios.post(`${API_BASE}/orders/`, payload)
      const msg = encodeURIComponent([
        'Nouvelle commande ISEP-AT 🛍️',
        `Nom : ${clientName}`,
        `Téléphone : ${clientPhone}`,
        `Département : ${department}`,
        'Produits :',
        ...products.map(p => `- ${p.name} (${Number(p.price).toLocaleString()} FCFA)`),
        `Total : ${Number(total).toLocaleString()} FCFA`,
        `Mode de paiement : ${paymentMethod}`,
      ].join('\n'))
      const wa = `https://wa.me/221783326970?text=${msg}`
      window.open(wa, '_blank')
      localStorage.removeItem('cart')
      navigate('/confirmation')
    } catch (e) {
      alert('Erreur lors de la commande')
    }
  }

  return (
    <div>
      <h2 style={{ color: '#8B4513' }}>Paiement</h2>
      <div style={formRow}>
        <label>Nom du client</label>
        <input value={clientName} onChange={(e)=>setClientName(e.target.value)} style={input} />
      </div>
      <div style={formRow}>
        <label>Téléphone</label>
        <input value={clientPhone} onChange={(e)=>setClientPhone(e.target.value)} style={input} />
      </div>
      <div style={formRow}>
        <label>Mode de paiement</label>
        <select value={paymentMethod} onChange={(e)=>setPaymentMethod(e.target.value)} style={input}>
          <option>Livraison</option>
          <option>Wave</option>
          <option>Orange Money</option>
          <option>Free Money</option>
        </select>
      </div>
      <div style={{ marginTop: 12, fontWeight: 'bold' }}>Total: {Number(total).toLocaleString()} FCFA</div>
      <button style={btn} onClick={order}>Commander via WhatsApp</button>
    </div>
  )
}

const formRow = { display: 'flex', flexDirection: 'column', gap: 6, margin: '10px 0' }
const input = { padding: 10, borderRadius: 8, border: '1px solid #ddd' }
const btn = { background: '#8B4513', color: '#fff', padding: '10px 14px', borderRadius: 10, marginTop: 12 }
