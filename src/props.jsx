import ProductCard from "./ProductCard";
import "./state.css";

export default function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "$500",
    },
    {
      id: 2,
      name: "Phone",
      price: "$250",
    },
    {
      id: 3,
      name: "Headphones",
      price: "$80",
    },
  ];

  return (
    <div className="app">
      <h1>Product List</h1>

      <div className="product-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      <div className="button-group">
        <button>Ali Products</button>
        <button>Cheap Products</button>
      </div>
    </div>
  );
}
