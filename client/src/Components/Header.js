import { Navbar, Nav, NavItem } from "reactstrap";
import logo from "../Images/logoGS.PNG";
import { Link, useNavigate } from "react-router-dom";
import "./FormStyle.css";
import axios from "axios";

const Header = ({ openRegister, openLogin, user, setUser }) => {
  const navigate = useNavigate();

  // Handle logout action
  const handleLogout = async () => {
    try {
      // Optional API logout call
      await axios.post(`${process.env.REACT_APP_SERVER_URL}/logout`);
    } catch (err) {
      console.error("Logout error");
    }

    setUser(null);
    navigate("/");
  };

  return (
    <Navbar className="header d-flex justify-content-between align-items-center px-3">
      <Nav className="d-flex align-items-center gap-3" style={{ width: "100%" }}>
        <NavItem>
          <Link to="/">
            <img src={logo} className="logo" alt="logo" />
          </Link>
        </NavItem>

        <NavItem>
          <Link to="/">Home</Link>
        </NavItem>

        <NavItem>
          <Link to="/AboutUs">AboutUs</Link>
        </NavItem>

        <NavItem>
          <Link to="/Service">Service</Link>
        </NavItem>

        {!user && (
          <>
            <NavItem>
              <Link
                to="#"
                onClick={(e) => {
                  e.preventDefault();
                  openRegister();
                }}
              >
                Sign up
              </Link>
            </NavItem>

            <NavItem>
              <Link
                to="#"
                onClick={(e) => {
                  e.preventDefault();
                  openLogin();
                }}
              >
                Login
              </Link>
            </NavItem>
          </>
        )}

        {/* Logout icon on the far right */}
        {user && (
          <NavItem style={{ marginLeft: "auto" }}>
            <span
              onClick={handleLogout}
              style={{ cursor: "pointer", fontSize: "20px", color: "white" }}
              title="Logout"
            >
              ⎋
            </span>
          </NavItem>
        )}
      </Nav>
    </Navbar>
  );
};

export default Header;
