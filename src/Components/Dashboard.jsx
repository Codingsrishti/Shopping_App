import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../Styles/Dashboard.css"; // Import CSS
import { FaStar } from "react-icons/fa"; // For rating stars

function Dashboard() {
  const [items, setItems] = useState([]);
  const [force, setForce] = useState(0);
  const navigate = useNavigate();

  // Fetch products
  useEffect(() => {
    axios
      .get("http://localhost:3000/Products")
      .then((res) => {
        setItems(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [force]);

  // Delete product
  function remove_item(id, name) {
    axios
      .delete(`http://localhost:3000/Products/${id}`)
      .then(() => {
        toast.success(`${name} has been deleted successfully ✅`);
        setForce((prev) => prev + 1);
      })
      .catch(() => {
        toast.error("Failed to delete ❌");
      });
  }

  // Edit product
  function edit_item(id) {
    navigate(`/admin-homepage/updateproduct/${id}`);
  }

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">📦 Product Dashboard</h2>

      <div className="product-grid">
        {items.length === 0 ? (
          <p className="no-products">No products found...</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="product-card">
              <div className="product-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="product-details">
                <Link
                  state={item}
                  to={`/admin-homepage/viewproduct/${item.id}`}
                  className="product-link"
                >
                  <h3>
                    {item.brand} | {item.name}
                  </h3>
                </Link>

                <p className="price-info">
                  <strike>M.R.P: ₹{item.price}</strike>
                  <br />
                  Offer Price:{" "}
                  <b>₹{(item.price - item.price * 0.15).toFixed(2)}</b>
                </p>

                <div className="product-meta">
                  <span className="rating">
                    {item.rating} <FaStar color="gold" />
                  </span>
                  <span className="stock">Stock: {item.stocks}</span>
                </div>

                <p className="desc">{item.desc}</p>

                <div className="action-buttons">
                  <button
                    onClick={() => edit_item(item.id)}
                    className="btn-edit"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => remove_item(item.id, item.name)}
                    className="btn-delete"
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
