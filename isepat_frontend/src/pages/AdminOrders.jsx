import { useEffect, useState } from 'react'
import axios from 'axios'
import * as XLSX from 'xlsx'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export default function AdminOrders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    axios.get(`${API_BASE}/orders/`).then((res) => setOrders(res.data))
  }, [])

  const exportExcel = () => {
    const rows = orders.map(o => ({
      ID: o.id,
      Nom: o.client_name,
      Téléphone: o.client_phone,
      Département: o.department,
      Paiement: o.payment_method,
      Produits: (o.products || []).join(', '),
      Total: o.total,
      Date: o.created_at,
    }))
    const sheet = XLSX.utils.json_to_sheet(rows)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, sheet, 'Commandes')
    XLSX.writeFile(wb, 'commandes.xlsx')
  }

  return (
    <div>
      <h2 style={{ color: '#8B4513' }}>Admin - Commandes</h2>
      <button onClick={exportExcel} style={btn}>Exporter en Excel</button>
      <table style={{ width: '100%', marginTop: 12, borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th><th>Nom</th><th>Téléphone</th><th>Département</th><th>Paiement</th><th>Produits</th><th>Total</th><th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.client_name}</td>
              <td>{o.client_phone}</td>
              <td>{o.department}</td>
              <td>{o.payment_method}</td>
              <td>{Array.isArray(o.products) ? o.products.join(', ') : ''}</td>
              <td>{Number(o.total).toLocaleString()} FCFA</td>
              <td>{new Date(o.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const btn = { background: '#8B4513', color: '#fff', padding: '10px 14px', borderRadius: 10, marginTop: 12 }
