import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <Container fluid className="about-section" style={{ 
      background: "#0a192f",
      minHeight: "100vh",
      paddingTop: "60px",
      paddingBottom: "60px",
      position: "relative"
    }}>
      {/* Animated background dots */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: "radial-gradient(circle, #64ffda 1px, transparent 1px)",
        backgroundSize: "50px 50px",
        opacity: 0.05,
        pointerEvents: "none"
      }} />

      <Container style={{ position: "relative", zIndex: 1 }}>
        <Row style={{ 
          justifyContent: "center", 
          padding: "20px",
          marginBottom: "60px" 
        }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <div style={{
              borderLeft: "4px solid #64ffda",
              paddingLeft: "20px",
              marginBottom: "30px"
            }}>
              <h1 style={{ 
                fontSize: "2.8em", 
                color: "#ccd6f6",
                fontWeight: "700",
                marginBottom: "10px",
                letterSpacing: "-1px"
              }}>
                Know Who <strong style={{ color: "#64ffda" }}>I AM</strong>
              </h1>
              <p style={{
                color: "#8892b0",
                fontSize: "1.1em",
                margin: 0
              }}>
                Passionate developer & problem solver
              </p>
            </div>
            <Aboutcard />
          </Col>
          <Col
            md={5}
            style={{ 
              paddingTop: "80px", 
              paddingBottom: "50px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
            className="about-img"
          >
            <div style={{
              position: "relative",
              padding: "20px"
            }}>
              <div style={{
                position: "absolute",
                top: "10px",
                left: "10px",
                right: "-10px",
                bottom: "-10px",
                background: "linear-gradient(135deg, #64ffda, #00d4ff)",
                borderRadius: "15px",
                opacity: 0.1,
                zIndex: 0
              }} />
              <img 
                src={laptopImg} 
                alt="about" 
                className="img-fluid" 
                style={{
                  borderRadius: "15px",
                  position: "relative",
                  zIndex: 1,
                  border: "2px solid #233554",
                  filter: "drop-shadow(0 20px 40px rgba(100, 255, 218, 0.1))"
                }}
              />
            </div>
          </Col>
        </Row>

        {/* Skillset Section */}
        <div style={{
          background: "linear-gradient(135deg, #112240 0%, #1a365d 100%)",
          borderRadius: "15px",
          padding: "50px 30px",
          marginBottom: "50px",
          border: "1px solid #233554",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{
            position: "absolute",
            top: "-50px",
            right: "-50px",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(100, 255, 218, 0.1), transparent)",
            borderRadius: "50%"
          }} />
          
          <h1 style={{
            fontSize: "2.3em",
            textAlign: "center",
            marginBottom: "40px",
            color: "#ccd6f6",
            fontWeight: "700",
            position: "relative"
          }}>
            Professional <strong style={{ 
              color: "#64ffda",
              borderBottom: "3px solid #64ffda",
              paddingBottom: "5px"
            }}>Skillset</strong>
          </h1>
          <Techstack />
        </div>

        {/* Tools Section */}
        <div style={{
          background: "linear-gradient(135deg, #1a365d 0%, #112240 100%)",
          borderRadius: "15px",
          padding: "50px 30px",
          border: "1px solid #233554",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{
            position: "absolute",
            bottom: "-50px",
            left: "-50px",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(0, 212, 255, 0.1), transparent)",
            borderRadius: "50%"
          }} />
          
          <h1 style={{
            fontSize: "2.3em",
            textAlign: "center",
            marginBottom: "40px",
            color: "#ccd6f6",
            fontWeight: "700",
            position: "relative"
          }}>
            <strong style={{ 
              color: "#00d4ff",
              borderBottom: "3px solid #00d4ff",
              paddingBottom: "5px"
            }}>Tools</strong> I Use
          </h1>
          <Toolstack />
        </div>
      </Container>
    </Container>
  );
}

export default About;