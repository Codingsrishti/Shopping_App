import Profile from './Profile';  // Adjust path if needed

function Navbar() {
  return (
    <div className="Navbar">
      <div className="logo">
        <h1>SHop<span>py</span> </h1>
      </div>
      <div className="search">
        <input type="text" placeholder='Enetr the name of accessories, electronics, groceries, fashion etc....' />
        <button className='btn btn-outline-primary py-1'>Search</button>
        <Link to="/admin-homepage/add-products">Add Product</Link>
      </div>
      <div className="profile">
        <Profile/>
      </div>
    </div>
  );
}

export default Navbar;
