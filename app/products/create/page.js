'use client';

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

const CreateProduct = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();
  console.log(router)

  const submitProductForm = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/products", { name, description });
      console.log("Product created:", res.data);
      router.push("/products");
    } catch (error) {
      console.error("Error creating product:", error);
    }
  };

  return (
    <div>
      <form onSubmit={submitProductForm}>
        <label>Enter Product Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <label>Enter Product Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />
        <button className="border-black" type="submit">
          Create Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
