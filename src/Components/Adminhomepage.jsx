import { Route, Routes, Link } from "react-router-dom";
import AddProducts from "./AddProducts";
import Dashboard from "./Dashboard";
import ViewProduct from "./ViewProduct";
import UpdateProduct from "./UpdateProduct";
import "../Styles/Admin_homepage.css"; // Importing CSS

function Admin_homepage() {
  return (
    <div className="admin-container">
      <nav className="admin-navbar">
        <h2 className="admin-title">Admin Dashboard</h2>
        <ul className="nav-links">
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/addproducts">Add Products</Link></li>
        </ul>
      </nav>

      <div className="admin-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/addproducts" element={<AddProducts />} />
          <Route path="/viewproduct/:id" element={<ViewProduct />} />
          <Route path="/updateproduct/:id" element={<UpdateProduct />} />
        </Routes>
      </div>
    </div>
  );
}

export default Admin_homepage;
