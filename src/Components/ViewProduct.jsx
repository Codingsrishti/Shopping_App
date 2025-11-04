import { useLocation } from "react-router-dom";
import "../Styles/ViewProduct.css";

function ViewProduct() {
  const location = useLocation();
  const product = location.state;

  if (!product) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>No product data found</h2>;
  }

  return (
    <div className="view-product">
      <div className="thumbnail">
        <img src={product.image || product.product} alt={product.name} />
      </div>

      <div className="desc">
        <h1>
          {product.name} <span>({product.category})</span>
        </h1>
        <h3 className="brand">Brand: {product.brand}</h3>

        <p className="price">
          M.R.P: <strike>₹{product.price}</strike>
        </p>
        <p className="offer">
          Offer Price: <b>₹{(product.price - product.price * 0.15).toFixed(2)}</b>
        </p>

        <p className="description">{product.description}</p>

        <div className="extra-info">
          <span className="rating">⭐ {product.ratings || product.rating}</span>
          <span className="stock">Stock: {product.stock || product.stocks}</span>
        </div>

        <button className="add-cart-btn">Add to Cart</button>
      </div>
    </div>
  );
}

export default ViewProduct;
