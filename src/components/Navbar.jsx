import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// nav con links y cuantos items hay en el carrito
function Navbar() {
  const { cartItems } = useCart();

  return (
    <nav>
      <span style={{ color: 'white', fontWeight: 'bold' }}>TechStore</span>
      <div>
        <Link to="/">Catálogo</Link>
        <Link to="/cart">Carrito ({cartItems.length})</Link>
      </div>
    </nav>
  );
}

export default Navbar;
