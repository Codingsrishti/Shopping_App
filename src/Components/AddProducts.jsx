import { useState } from "react";
import { toast } from "react-toastify";
import "../Styles/AddProducts.css";
import axios from "axios";

export default function AddProducts() {
  const [products, setProducts] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    description: "",
    product: "",
    stock: "",
    ratings: "",
  });

  const category = [
    "Technology", "Health", "Education", "Finance", "Sports", "Entertainment",
    "Travel", "Food", "Fashion", "Science", "Art", "Business", "Lifestyle",
    "Politics", "Environment", "History", "Automotive", "Real Estate", "Gaming", "Books"
  ];

  const brand = [
    "Apple", "Nike", "Samsung", "Coca-Cola", "Toyota", "Amazon", "Google",
    "Microsoft", "Adidas", "Sony", "Pepsi", "Intel", "Netflix", "BMW",
    "McDonald's", "Facebook", "Louis Vuitton", "Starbucks", "Huawei", "Tesla"
  ];

  // handle input change
  function handleProductForm(e) {
    const { name, value } = e.target;
    setProducts((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  // submit form
  async function register_admin(e) {
    e.preventDefault();
    console.log("Submitting:", products);

    try {
      // 👇 Important: use the correct backend port (check your JSON Server or backend)
      const res = await axios.post("http://localhost:3001/products", products);
      console.log("Response:", res);
      toast.success("Product added successfully!");
      setProducts({
        name: "",
        category: "",
        brand: "",
        price: "",
        description: "",
        product: "",
        stock: "",
        ratings: "",
      });
    } catch (err) {
      console.error("Error:", err);
      toast.error("Failed to add product!");
    }
  }

  return (
    <>
      <h1>Add My Products</h1>
      <form onSubmit={register_admin}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={products.name}
          onChange={handleProductForm}
          placeholder="Enter the product name"
          required
        />

        <label>Product Category</label>
        <select
          onChange={handleProductForm}
          value={products.category}
          name="category"
          required
        >
          <option value="">-- Select Category --</option>
          {category.map((item, index) => (
            <option key={index} value={item}>{item}</option>
          ))}
        </select>

        <label>Product Brand</label>
        <select
          onChange={handleProductForm}
          value={products.brand}
          name="brand"
          required
        >
          <option value="">-- Select Brand --</option>
          {brand.map((item, index) => (
            <option key={index} value={item}>{item}</option>
          ))}
        </select>

        <label>Product Price</label>
        <input
          type="number"
          name="price"
          value={products.price}
          onChange={handleProductForm}
          placeholder="Enter price"
          required
        />

        <label>Product Description</label>
        <textarea
          name="description"
          value={products.description}
          onChange={handleProductForm}
          rows="4"
          placeholder="Describe your product"
        ></textarea>

        <label>Product Image URL</label>
        <input
          type="text"
          name="product"
          value={products.product}
          onChange={handleProductForm}
          placeholder="Enter image URL"
        />

        <label>Stock</label>
        <input
          type="number"
          name="stock"
          value={products.stock}
          onChange={handleProductForm}
        />

        <label>Ratings</label>
        <input
          type="number"
          name="ratings"
          value={products.ratings}
          onChange={handleProductForm}
        />

        <button type="submit">Add Product</button>
      </form>
    </>
  );
}
