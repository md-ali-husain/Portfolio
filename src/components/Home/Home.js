import React, { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Type from "./Type";
import "./Home.css";

function Home() {
  useEffect(() => {
    console.log("Home component mounted");
    console.log("Preloader element:", document.getElementById("preloader"));
    console.log("Preloader-none element:", document.getElementById("preloader-none"));
  }, []);

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content">
          <Row>
            <Col md={12} className="home-header text-center">
              <h1 className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'M <strong className="main-name">Md Ali Husain</strong>
              </h1>

              <div className="type-wrapper">
                <Type />
              </div>

              {/* Simple direct link - no JavaScript */}
              <a 
                href="/project" 
                className="intro-button"
                style={{
                  display: 'inline-block',
                  padding: '10px 30px',
                  border: '2px solid #64ffda',
                  color: '#64ffda',
                  backgroundColor: 'transparent',
                  textDecoration: 'none',
                  borderRadius: '5px',
                  fontSize: '1.1rem',
                  marginTop: '25px',
                  cursor: 'pointer',
                  position: 'relative',
                  zIndex: 9999,
                  pointerEvents: 'auto'
                }}
              >
                View My Work
              </a>
            </Col>
          </Row>
        </Container>
      </Container>
    </section>
  );
}

export default Home;