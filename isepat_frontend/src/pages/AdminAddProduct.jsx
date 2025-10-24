import { useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export default function AdminAddProduct() {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [department, setDepartment] = useState('Informatique')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_BASE}/products/`, { name, price, department })
      alert('Produit ajouté')
      setName(''); setPrice('')
    } catch (e) {
      alert('Erreur lors de l\'ajout')
    }
  }

  return (
    <form onSubmit={submit}>
      <h2 style={{ color: '#8B4513' }}>Ajouter un produit</h2>
      <div style={row}><label>Nom</label><input value={name} onChange={e=>setName(e.target.value)} style={input}/></div>
      <div style={row}><label>Prix</label><input type="number" value={price} onChange={e=>setPrice(e.target.value)} style={input}/></div>
      <div style={row}>
        <label>Département</label>
        <select value={department} onChange={e=>setDepartment(e.target.value)} style={input}>
          <option>Informatique</option>
          <option>Automobile</option>
        </select>
      </div>
      <button style={btn} type="submit">Ajouter</button>
    </form>
  )
}

const row = { display: 'flex', flexDirection: 'column', gap: 6, margin: '8px 0' }
const input = { padding: 10, borderRadius: 8, border: '1px solid #ddd' }
const btn = { background: '#8B4513', color: '#fff', padding: '10px 14px', borderRadius: 10, marginTop: 12 }
