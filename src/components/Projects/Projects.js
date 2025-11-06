import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";

import Event from "../../Assets/Projects/Events.jpg";
import Movies from "../../Assets/Projects/movies.jpg";
import food from "../../Assets/Projects/foodimg.jpg";
import Class from "../../Assets/Projects/class-meg.jpg";
import centrio from "../../Assets/Projects/centrio-app.jpg";
import Ecomarce from "../../Assets/Projects/E-comarce.jpg";

function Projects() {
  return (
    <Container
      fluid
      className="project-section"
      style={{
        background: "#0a192f",
        minHeight: "100vh",
        paddingTop: "80px",
        paddingBottom: "80px",
        position: "relative",
      }}
    >
      {/* Subtle background dots */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(100,255,218,0.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.05,
          pointerEvents: "none",
        }}
      />

      <Container style={{ position: "relative", zIndex: 2 }}>
        <h1
          style={{
            fontSize: "2.6em",
            textAlign: "center",
            marginBottom: "20px",
            color: "#ccd6f6",
            fontWeight: "600",
          }}
        >
          My Recent <strong style={{ color: "#64ffda" }}>Works</strong>
        </h1>
        <p
          style={{
            color: "#8892b0",
            textAlign: "center",
            fontSize: "1.1em",
            marginBottom: "60px",
            maxWidth: "650px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Here are a few projects I’ve worked on recently.
        </p>

        <Row
          style={{
            justifyContent: "center",
            rowGap: "40px",
          }}
        >
          {/* Reusable Card Component */}
          {[
            {
              img: food,
              title: "Food Delivery App",
              desc: "Discover a wide selection of delicious meals from your favorite local restaurants, delivered right to your doorstep. Browse menus, read reviews, and enjoy exclusive deals with a simple, seamless ordering experience.",
            },
            {
              img: centrio,
              title: "Centrio App",
              desc: "Centrio is a workforce management platform that enhances team collaboration, real-time task tracking, and employee visibility. It offers an elegant UI and seamless integrations across Android and iOS devices.",
            },
            {
              img: Movies,
              title: "Movies App",
              desc: "A cross-platform movie app built with Flutter. It lets users browse, search, and manage favorite movies and TV shows with a beautiful interface and real-time data integration.",
            },
            {
              img: Ecomarce,
              title: "E-Commerce Platform",
              desc: "A modern e-commerce system that supports product browsing, secure checkout, order tracking, and payment gateway integration for a smooth online shopping experience.",
            },
            {
              img: Event,
              title: "Event Management System",
              desc: "A complete event management system to plan, organize, and analyze events efficiently. Features automation, real-time analytics, and streamlined workflows for event organizers.",
            },
            {
              img: Class,
              title: "Class Management",
              desc: "A classroom management system that helps teachers manage classes, plan lessons, and ensure efficient learning through structured organization and interactive tools.",
            },
          ].map((card, index) => (
            <Col key={index} md={4} sm={6} className="d-flex">
              <div
                className="project-card-container"
                style={{
                  background: "#112240",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(2,12,27,0.7)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                  transition:
                    "transform 0.4s ease, box-shadow 0.4s ease, background 0.4s ease",
                }}
              >
                <img
                  src={card.img}
                  alt={card.title}
                  style={{
                    height: "220px",
                    objectFit: "cover",
                    width: "100%",
                    transition: "transform 0.4s ease",
                  }}
                  className="card-image"
                />
                <div style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ color: "#64ffda", marginBottom: "12px" }}>
                    {card.title}
                  </h3>
                  <p style={{ color: "#ccd6f6", lineHeight: "1.6" }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Custom CSS for Hover Effects */}
      <style>{`
        .project-card-container:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 12px 25px rgba(100, 255, 218, 0.2);
          background: linear-gradient(135deg, #112240 0%, #0a192f 100%);
        }

        .project-card-container:hover img {
          transform: scale(1.05);
          filter: brightness(1.1);
        }
      `}</style>
    </Container>
  );
}

export default Projects;
