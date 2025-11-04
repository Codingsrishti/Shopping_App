import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../Styles/UpdateProduct.css";

function UpdateProduct() {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    description: "",
    product: "",
    stock: "",
    ratings: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();

  const categories = [
    "Technology", "Health", "Education", "Finance", "Sports", "Entertainment", 
    "Travel", "Food", "Fashion", "Science", "Art", "Business", 
    "Lifestyle", "Politics", "Environment", "History", "Automotive", 
    "Real Estate", "Gaming", "Books"
  ];

  const brands = [
    "Apple", "Nike", "Samsung", "Coca-Cola", "Toyota", "Amazon", 
    "Google", "Microsoft", "Adidas", "Sony", "Pepsi", "Intel", 
    "Netflix", "BMW", "McDonald's", "Facebook", "Louis Vuitton", 
    "Starbucks", "Huawei", "Tesla"
  ];

  // Handle input change
  function handleProductForm(e) {
    const { name, value } = e.target;
    setProduct((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  // Fetch existing product data
  useEffect(() => {
    axios
      .get(`http://localhost:1000/Products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to fetch product details");
      });
  }, [id]);

  // Update product data
  function update_item(e) {
    e.preventDefault();
    axios
      .put(`http://localhost:1000/Products/${id}`, product)
      .then(() => {
        toast.success("Product updated successfully!");
        navigate("/admin-homepage");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to update product");
      });
  }

  return (
    <div className="update-container">
      <h1>Update Product</h1>

      <form className="update-form" onSubmit={update_item}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleProductForm}
          placeholder="Enter product name"
        />

        <label>Category</label>
        <select
          name="category"
          value={product.category}
          onChange={handleProductForm}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <label>Brand</label>
        <select
          name="brand"
          value={product.brand}
          onChange={handleProductForm}
        >
          <option value="">Select Brand</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleProductForm}
        />

        <label>Description</label>
        <textarea
          name="description"
          value={product.description}
          onChange={handleProductForm}
          rows="4"
          placeholder="Describe the product"
        ></textarea>

        <label>Product Image URL</label>
        <input
          type="text"
          name="product"
          value={product.product}
          onChange={handleProductForm}
          placeholder="Paste image URL"
        />

        <label>Stock</label>
        <input
          type="number"
          name="stock"
          value={product.stock}
          onChange={handleProductForm}
        />

        <label>Ratings</label>
        <input
          type="number"
          name="ratings"
          value={product.ratings}
          onChange={handleProductForm}
          step="0.1"
        />

        <button type="submit">Update Product</button>
      </form>
    </div>
  );
}

export default UpdateProduct;
