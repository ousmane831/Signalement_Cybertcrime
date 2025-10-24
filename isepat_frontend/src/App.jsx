import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import Payment from './pages/Payment'
import Confirmation from './pages/Confirmation'
import AdminAddProduct from './pages/AdminAddProduct'
import AdminOrders from './pages/AdminOrders'

function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <header style={{ background: '#8B4513', color: '#fff', padding: '12px 20px' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>ISEP-AT Shop</Link>
      </header>
      <main style={{ maxWidth: 960, margin: '0 auto', padding: 20 }}>{children}</main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:department" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/admin/products" element={<AdminAddProduct />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
