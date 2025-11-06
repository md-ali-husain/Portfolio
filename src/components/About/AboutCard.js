import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card
      className="quote-card-view"
      style={{
        background: "rgba(255, 255, 255, 0.05)",
        border: "1px solid rgba(199, 112, 240, 0.2)",
        boxShadow: "0 8px 25px rgba(199, 112, 240, 0.1)",
        borderRadius: "16px",
        backdropFilter: "blur(12px)",
        padding: "2rem",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow =
          "0 10px 30px rgba(199, 112, 240, 0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 8px 25px rgba(199, 112, 240, 0.1)";
      }}
    >
      <Card.Body>
        <blockquote className="blockquote mb-0" style={{ color: "#f3f0fa" }}>
          <p
            style={{
              textAlign: "justify",
              fontSize: "1.1rem",
              lineHeight: "1.8",
              color: "#d8d4e8",
            }}
          >
            Hi Everyone, I am{" "}
            <span className="purple" style={{ fontWeight: 600 }}>
              Md Ali Husain
            </span>{" "}
            from{" "}
            <span className="purple" style={{ fontWeight: 600 }}>
              Aurangabad, Bihar, India
            </span>
            .
            <br />
            <br />
            I'm a{" "}
            <span className="purple">passionate Software Developer</span> with
            experience in building{" "}
            <span className="purple">scalable cross-platform applications</span>
            . Skilled in <span className="purple">React</span>,{" "}
            <span className="purple">React Native</span>,{" "}
            <span className="purple">Node.js</span>, and other modern
            technologies, I enjoy solving real-world problems and delivering{" "}
            <span className="purple">impactful solutions</span>.
            <br />
            <br />
            I have completed an{" "}
            <span className="purple">MCA in Computer Science</span> from{" "}
            <span className="purple">Galgotias University</span>.
            <br />
            <br />
            <span
              style={{
                fontSize: "1.15rem",
                fontWeight: "500",
                color: "#c9a5e0",
              }}
            >
              Apart from coding, here are a few activities I love to do!
            </span>
          </p>

          <ul style={{ paddingLeft: 0, marginTop: "1.5rem" }}>
            {[
              {
                title: "Building Personal Projects",
                desc: "— web apps, mobile apps, or exploring new technologies.",
              },
              {
                title: "Learning New Programming Languages or Frameworks",
                desc: "— staying updated with tools like Dart, Docker, or Flutter.",
              },
              {
                title: "AI/ML Experimentation",
                desc: "— exploring datasets, training models, or creating AI-driven apps.",
              },
            ].map((item, index) => (
              <li
                key={index}
                className="about-activity"
                style={{
                  marginBottom: "1rem",
                  padding: "1.2rem",
                  background:
                    "linear-gradient(145deg, rgba(155,126,172,0.15), rgba(100,80,130,0.05))",
                  borderRadius: "12px",
                  borderLeft: "4px solid rgba(199,112,240,0.6)",
                  listStyle: "none",
                  transition: "all 0.3s ease",
                  fontSize: "1.05rem",
                  color: "#e2d8f1",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background =
                    "linear-gradient(145deg, rgba(199,112,240,0.15), rgba(155,126,172,0.1))")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    "linear-gradient(145deg, rgba(155,126,172,0.15), rgba(100,80,130,0.05))")
                }
              >
                <ImPointRight
                  style={{
                    color: "rgb(199, 112, 240)",
                    marginRight: "12px",
                    fontSize: "1.2rem",
                  }}
                />{" "}
                <span
                  style={{
                    fontWeight: "500",
                    color: "#e8d5f5",
                  }}
                >
                  {item.title}
                </span>{" "}
                {item.desc}
              </li>
            ))}
          </ul>

          <p
            style={{
              color: "rgb(199, 112, 240)",
              fontSize: "1.25rem",
              fontStyle: "italic",
              marginTop: "2rem",
              padding: "1.2rem",
              background: "rgba(199, 112, 240, 0.08)",
              borderRadius: "10px",
              borderLeft: "4px solid rgba(199, 112, 240, 0.7)",
              textAlign: "center",
              boxShadow: "0 0 10px rgba(199, 112, 240, 0.15)",
            }}
          >
            “Strive to build things that make a difference!”
          </p>

          <footer
            className="blockquote-footer"
            style={{
              color: "rgba(199, 112, 240, 0.8)",
              fontSize: "1.05rem",
              marginTop: "1rem",
              fontWeight: "500",
            }}
          >
            — Md Ali Husain
          </footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
