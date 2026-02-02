import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart, cart } = useCart();

  useEffect(() => {
    if (!id) {
      setError("No product id provided");
      setLoading(false);
      return;
    }

    // Mock product data
    const mockProduct = {
      id: id,
      title: `Product ${id}`,
      description: `This is a detailed description for product ${id}`,
      price: (Math.random() * 1000).toFixed(2),
      image: "https://via.placeholder.com/300?text=Product"
    };

    setProduct(mockProduct);
    setLoading(false);
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!product) return <div>No product found</div>;

  return (
    <div className="product-details-container">
      <h1>Product Details</h1>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: 200, height: 200, objectFit: "contain" }}
      />

      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>${product.price}</h3>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
      <br></br>
      <Link to="/products">Back to Products</Link>
      <span> Items in cart: {cart.length}</span>
    </div>
  );
}

export default ProductDetails;