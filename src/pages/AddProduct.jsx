import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    await axios.post("/products", { name, price });
    navigate("/dashboard");
  };

  return (
    <>
      <h2>Add Product</h2>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <button onClick={submit}>Add</button>
    </>
  );
}
