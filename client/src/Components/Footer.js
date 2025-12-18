
import { Link, useNavigate } from "react-router-dom";
import GreenSpaceLogo from "../Images/GreenSpaceLogo.png"; // Optional logo for modal
import "./login.css";
const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#59a279ff', color: 'white', padding: '2rem 1rem', marginTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1rem' }}>
        {/* Brand */}
        {/* Brand */}
<div style={{
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center"
}}>
  <img
    src={GreenSpaceLogo}
    alt="Logo"
    style={{ width: "70px", height: "auto" }}
  />
  <h2 style={{
    fontWeight: "bold",
    color: "white",
    marginTop: "0.5rem",
    fontSize: "1.2rem"  
  }}>
    GreenSpace
  </h2>
</div>


        {/* Quick Links */}
        <div>
          <h5 style={{ fontWeight: 'bold' }}>Quick Links</h5>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            <li><Link  to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link></li>
            <li><Link  to="/AboutUs" style={{ color: 'white', textDecoration: 'none' }}>About Us</Link></li>
            <li><Link to="/Service" style={{ color: 'white', textDecoration: 'none' }}>Services</Link></li>
           
          </ul>
        </div>

        {/* Developers */}
        <div>
          <h5 style={{ fontWeight: 'bold' }}>Developers</h5>
          <p style={{ margin: '2px 0' }}>Ahad Al Hinaai</p>
          <p style={{ margin: '2px 0' }}>Aya Al Harrasi</p>
          <p style={{ margin: '2px 0' }}>Hamida Al Nahdi</p>
        </div>

        {/* Contact Informatiللعنوانon */}
        <div>
          <h5 style={{ fontWeight: 'bold' }}>Contact Information</h5>
          <p>📞 79042993</p>
          <p>✉️ GreenSpace@gmail.com</p>
        </div>
      </div>

      {/* Bottom Line */}
      <div style={{ textAlign: 'center', marginTop: '2rem', borderTop: '1px solid #ccc', paddingTop: '1rem', color: '#eee' }}>
        © 2025 GreenSpace | All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;