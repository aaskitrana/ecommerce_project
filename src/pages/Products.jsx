import ProductCard from "../components/ProductCard";

const sampleProducts = [
  { id: 1, name: "Laptop"},
  { id: 2, name: "Headphones"},
  { id: 3, name: "Smartphone"},
];

function Products() {
  return (
    <div>
      <h2>Our Products</h2>
      <div className="product-grid">
        {sampleProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Products;
