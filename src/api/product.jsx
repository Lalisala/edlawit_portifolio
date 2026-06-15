import { useEffect, useState } from "react";
import "./product.css";

export default function Product() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    const productContainer = document.getElementById("products");
    fetch("https://fakestoreapi.com/products")
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setProduct(data);
        console.log(data);
        data.forEach(function (product) {
          const productCard = document.createElement("div");

          productCard.innerHTML = `
      <img src="${product.image}" />
      <div>${product.title}</div>
      <div>${product.price}</div>
      <div>${product.category}</div>
       `;
          productContainer.appendChild(productCard);
        });
      });
  }, []);

  return (
    <>
      <h1>product list</h1>
      <div className="productConatiner">
        {product.map((item) => (
          <div className="productCard" key={item.key}>
            <img src={item.image} width="120" alt={item.title} />
            <h3>{item.title}</h3>
            <p>price:${item.price}</p>
            <p>category:{item.category}</p>
          </div>
        ))}
      </div>
      <div>
        <button onclick> display all product</button>
        <button>cheap product</button>
      </div>
    </>
  );
}
