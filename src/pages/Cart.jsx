import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

function Cart() {
  const { cartItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: '1rem' }}>
        <h1>Carrito</h1>
        <p>No hay productos en el carrito.</p>
        <Link to="/">Ir al catálogo</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Carrito</h1>
      {/* lista de lo que agregaron */}
      {cartItems.map((item, index) => (
        <div key={index} className="cart-item">
          <img src={item.image} alt={item.title} />
          <div>
            <p>{item.title}</p>
            <p>${item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;
