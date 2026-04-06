import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// tarjeta de cada producto
function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <button onClick={() => navigate(`/product/${product.id}`)}>Ver más</button>
      <button onClick={() => addToCart(product)}>Agregar al carrito</button>
    </div>
  );
}

export default ProductCard;
