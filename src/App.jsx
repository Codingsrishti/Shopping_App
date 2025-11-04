import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./Components/LandingPage";
import AddProducts from "./Components/AddProducts";
import Adminhomepage from "./Components/Adminhomepage";
import UserLogin from "./Components/UserLogin";
import ErrorPage from "./Components/ErrorPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/addproducts" element={<AddProducts />} />
        <Route path="/Admin-homepage" element={<Adminhomepage />} />
        <Route path="/user-login" element={<UserLogin />} />

        {/* 404 Page */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
