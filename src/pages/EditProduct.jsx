import { useState, useEffect } from "react";
import axios from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({ name: "", price: "" });

  useEffect(() => {
    axios.get("/products").then((res) => {
      const found = res.data.find((p) => p._id === id);
      setProduct(found);
    });
  }, [id]);

  const submit = async () => {
    await axios.put(`/products/${id}`, product);
    navigate("/dashboard");
  };

  return (
    <>
      <h2>Edit Product</h2>
      <input value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} />
      <input value={product.price} onChange={(e) => setProduct({ ...product, price: e.target.value })} />
      <button onClick={submit}>Update</button>
    </>
  );
}
