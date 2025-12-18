import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Home from "./Components/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row } from "reactstrap";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ListPlants from "./Components/ListPlants";
import Cart from "./Components/Cart";
import EditPlant from "./Components/UpdateProduct";
import Orders from "./Components/Orders";
import AdminOrders from "./Components/AdminOrders";
import AdminDashboard from "./Components/AdminDashboard";
import Service from "./Components/Services";
import AboutUs from "./Components/AboutUs";
import AddPlant from "./Components/AddPlant";
import { useState } from "react";
import Register from "./Components/Register";
import Login from "./Components/Login";

const App = () => {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState(null); // Logged-in user

  return (
    <Container fluid>
      <Router>
        <Row>
          <Header
            openRegister={() => setIsRegisterOpen(true)}
            openLogin={() => setIsLoginOpen(true)}
            user={user}
            setUser={setUser}
          />
        </Row>

        <Row className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/list-plants" element={<ListPlants />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/update-product/:id" element={<EditPlant />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/AddPlant" element={<AddPlant />} />
            <Route path="/Service" element={<Service />} />
            <Route path="/AboutUs" element={<AboutUs />} />
          </Routes>
        </Row>

        <Register
          isOpen={isRegisterOpen}
          onClose={() => setIsRegisterOpen(false)}
          onOpenLogin={() => {
            setIsRegisterOpen(false);
            setIsLoginOpen(true);
          }}
        />

        <Login
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
          setUser={setUser} // ✅ IMPORTANT
        />

        <Row>
          <Footer />
        </Row>
      </Router>
    </Container>
  );
};

export default App;
