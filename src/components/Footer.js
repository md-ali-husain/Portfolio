import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillGithub, AiOutlineTwitter } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const iconStyle = {
    color: "#ccd6f6",
    fontSize: "1.4rem",
    transition: "color 0.3s ease, transform 0.3s ease",
  };

  const hoverEffect = `
    .social-icons a:hover {
      color: #64ffda !important;
      transform: translateY(-3px);
    }
  `;

  return (
    <footer
      style={{
        background: "#0a192f",
        borderTop: "1px solid rgba(100,255,218,0.1)",
        padding: "15px 0",
        fontSize: "0.95rem",
        color: "#8892b0",
      }}
    >
      <Container fluid style={{ maxWidth: "1100px" }}>
        <Row className="align-items-center text-center text-md-start">
          <Col md={4} sm={12} style={{ marginBottom: "10px" }}>
            <h6 style={{ color: "#ccd6f6", margin: 0, fontWeight: 500 }}>
              Designed & Developed by{" "}
              <span style={{ color: "#64ffda" }}>Md Ali Husain</span>
            </h6>
          </Col>

          <Col
            md={4}
            sm={12}
            style={{
              textAlign: "center",
              marginBottom: "10px",
            }}
          >
            <p style={{ margin: 0 }}>© 2025 Md Ali Husain. All rights reserved.</p>
          </Col>

          <Col
            md={4}
            sm={12}
            style={{ textAlign: "center", display: "flex", justifyContent: "center" }}
          >
            <ul
              className="footer-icons"
              style={{
                listStyle: "none",
                display: "flex",
                gap: "18px",
                margin: 0,
                padding: 0,
              }}
            >
              <li className="social-icons">
                <a
                  href="https://github.com/md-ali-husain"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={iconStyle}
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/md-ali-husain/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={iconStyle}
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://x.com/md_ali41205"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={iconStyle}
                >
                  <AiOutlineTwitter />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>

      {/* Hover Animation */}
      <style>{hoverEffect}</style>
    </footer>
  );
}

export default Footer;
