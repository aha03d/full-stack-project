import { motion } from "framer-motion";
import { Row, Col } from "reactstrap";
import plant from "../Images/plant0.png";
import "./Banner.css";

const Banner = () => {
  return (
    <div className="banner-section py-5">
      <Row className="align-items-center">
       
        {/* النص يسار */}
        <Col md={6} className="px-5">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="display-5 fw-bold">
              <span style={{ color: "#000" }}>
                Nature in Your <br /> Space
              </span>{" "}
              <span style={{ color: "#2f7d32" }}>
                Beauty & Freshness
              </span>
            </h1>

            <p className="text-secondary fs-5 mt-3">
              Discover a carefully curated selection of vibrant plants that bring
              life and tranquility to your home. From indoor plants to garden
              favorites, we make growing green easy and affordable.
            </p>
          </motion.div>
        </Col>

        {/* المشهد يمين */}
        <Col md={6}>
          <div className="scene">
            <div className="scene-bg"></div>

            <motion.img
              src={plant}
              alt="plant"
              className="plant"
              initial={{ opacity: 0, x: 120 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            />
          </div>
        </Col>

      </Row>
    </div>
  );
};

export default Banner;