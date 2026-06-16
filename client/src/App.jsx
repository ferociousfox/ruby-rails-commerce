import { Outlet } from 'react-router-dom'; 
import { CartProvider } from './context/CartContext';
import Navbar from './Navbar';
import './App.css'

function App() {
  return (
    <CartProvider>
      <Navbar />
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </CartProvider>
  )
}

export default App
