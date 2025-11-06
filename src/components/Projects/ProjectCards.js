import React from "react";
import Card from "react-bootstrap/Card";

function ProjectCard(props) {
  return (
    <Card className="project-card-view" style={{ marginBottom: "30px" }}>
      <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      <Card.Body>
        <Card.Title>{props.title}</Card.Title>
        <Card.Text style={{ textAlign: "justify" }}>{props.description}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;
