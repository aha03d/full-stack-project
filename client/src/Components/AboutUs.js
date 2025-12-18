import { motion } from "framer-motion";
import { Row, Col } from "reactstrap";
import plant from "../Images/plant.png"; // Place your image in this path
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-section py-5">
      <Row className="align-items-center">
        {/* Building Image with Blue Background Shape */}
        <Col md={6} className="position-relative">
          <div className="green-rectangle"></div>
          <motion.img
            src={plant}
            alt="Home Nest Building"
            className="img-fluid position-relative plant-image"
            initial={{ opacity: 0, x: -150 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          />
        </Col>

        {/* About Us Text */}
        <Col md={6} className="px-5" >
          <motion.h2
            role='title'
            className="#1b7845ff fw-bold"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            About Us
          </motion.h2>
          <motion.p
            role='text'
            className="text-secondary fs-5 mt-3"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4 }}
          >
            GreenSpace is an online plant nursery that makes bringing nature into your space easy.
            We offer a selection of healthy indoor and outdoor plants with simple shopping and fast delivery.
            We believe greenery adds beauty and calm to every place.
          </motion.p>
        </Col>
      </Row>
    </div>
  );
};

export default AboutUs;