import { useState } from "react";
import API from "../utils/api";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const [form, setForm] = useState({ name: "", price: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/products", form);
    navigate("/products");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Product</h2>
      <input placeholder="Product Name"
        onChange={(e)=>setForm({...form,name:e.target.value})}
      />
      <input placeholder="Price"
        onChange={(e)=>setForm({...form,price:e.target.value})}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddProduct;