import { useEffect, useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/products").then((res) => setProducts(res.data));
  }, []);

  const del = async (id) => {
    await axios.delete(`/products/${id}`);
    setProducts(products.filter((p) => p._id !== id));
  };

  return (
    <>
      <Navbar />
      <h2>Products</h2>
      {products.map((p) => (
        <div key={p._id}>
          {p.name} - ₹{p.price}
          <Link to={`/edit/${p._id}`}> Edit </Link>
          <button onClick={() => del(p._id)}>Delete</button>
        </div>
      ))}
    </>
  );
}
