import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src="https://via.placeholder.com/200?text=Product" alt={product.name} />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-price">${(Math.random() * 1000).toFixed(2)}</p>
        <Link to={`/product/${product.id}`} className="btn-view">
          View Details
        </Link>
        <button className="btn-add-cart">Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
