//import User from "./User";
import Banner from "./TopBanner";
import AboutUs from "./AboutUs";
import { Row, Col } from "reactstrap";
import Service from "./Services";

const Home = () => {
 
  return (
    <>
      <Row>
        <Col>
          <Banner />
        </Col>
      </Row>
      <Row>
        <Col>
           <AboutUs />
        </Col>
      </Row>
      <Row>
        <Col>
          <Service />
        </Col>
      </Row>


     
    </>
  );
};

export default Home;
