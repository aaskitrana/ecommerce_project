import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>Welcome to ShopEasy</h1>
        <p>Find the best products at amazing prices</p>
        <Link to="/products" className="cta-button">Shop Now</Link>
      </div>
      
      <div className="home-features">
        <div className="feature">
          <h3>Free Shipping</h3>
          <p>On orders over $50</p>
        </div>
        <div className="feature">
          <h3>Easy Returns</h3>
          <p>30-day money back guarantee</p>
        </div>
        <div className="feature">
          <h3>24/7 Support</h3>
          <p>Dedicated customer service</p>
        </div>
      </div>
    </div>
  );
}

export default Home;