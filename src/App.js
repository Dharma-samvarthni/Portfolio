import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Navbar, Nav, Card, Badge } from "react-bootstrap";

export default function Portfolio() {
  return (
    <div style={{ backgroundColor: "#0b0f14", color: "#e5e7eb" }}>

      {/* HEADER */}
      <div
        className="text-center py-5"
        style={{
          background: "linear-gradient(135deg,#ff8c00,#b45309)",
          color: "#000"
        }}
      >
        <h1 className="display-5 fw-bold">Dharmasamvarthni</h1>
        <p className="fs-5">B.Tech Information Technology | Full Stack Developer</p>
        <p>
          Passionate IT student focused on MERN stack development,
          backend engineering and problem solving.
        </p>
      </div>

      {/* NAVBAR */}
      <Navbar bg="dark" variant="dark" sticky="top" expand="lg">
        <Container>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="mx-auto">

              <Nav.Link className="text-warning fw-semibold" href="#about">About</Nav.Link>
              <Nav.Link className="text-warning fw-semibold" href="#skills">Skills</Nav.Link>
              <Nav.Link className="text-warning fw-semibold" href="#projects">Projects</Nav.Link>
              <Nav.Link className="text-warning fw-semibold" href="#internship">Internship</Nav.Link>
              <Nav.Link className="text-warning fw-semibold" href="#education">Education</Nav.Link>
              <Nav.Link className="text-warning fw-semibold" href="#contact">Contact</Nav.Link>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ABOUT */}
      <Container id="about" className="py-5">
        <h2 className="text-warning mb-3">About Me</h2>
        <Card bg="dark" text="light" className="shadow border-warning">
          <Card.Body>
            I am a 3rd year B.Tech Information Technology student with strong
            interest in full stack development and backend systems. I enjoy
            solving real-world problems using Java and MERN stack technologies
            and building scalable applications.
          </Card.Body>
        </Card>
      </Container>

      {/* SKILLS */}
      <Container id="skills" className="py-5">
        <h2 className="text-warning mb-3">Technical Skills</h2>
        <Card bg="dark" text="light" className="shadow border-warning">
          <Card.Body>
            {[
              "Java",
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Node.js",
              "Express.js",
              "MongoDB",
              "MySQL",
              "REST API",
              "Git",
              "GitHub",
              "Bootstrap",
              "Figma"
            ].map(skill => (
              <Badge
                key={skill}
                bg="warning"
                text="dark"
                className="m-1 p-2 fw-semibold"
              >
                {skill}
              </Badge>
            ))}
          </Card.Body>
        </Card>
      </Container>

      {/* PROJECTS */}
      <Container id="projects" className="py-5">
        <h2 className="text-warning mb-3">Projects</h2>

        <Card bg="dark" text="light" className="shadow border-warning mb-3">
          <Card.Body>
            <Card.Title className="text-warning">
              Blood Donation Management System (MERN)
            </Card.Title>
            <Card.Text>
              Developed a full stack web application for managing blood donors,
              hospitals, requests and availability using React, Node.js,
              Express and MongoDB.
            </Card.Text>
          </Card.Body>
        </Card>

        <Card bg="dark" text="light" className="shadow border-warning mb-3">
          <Card.Body>
            <Card.Title className="text-warning">
              Smart Mahakumbh Navigation System
            </Card.Title>
            <Card.Text>
              Designed a smart crowd management prototype providing real-time
              alerts, emergency routing, smart parking and offline maps.
            </Card.Text>
          </Card.Body>
        </Card>

        <Card bg="dark" text="light" className="shadow border-warning">
          <Card.Body>
            <Card.Title className="text-warning">
              Personal Portfolio Website
            </Card.Title>
            <Card.Text>
              Built a responsive portfolio website using React and Bootstrap
              with dark orange-themed UI.
            </Card.Text>
          </Card.Body>
        </Card>
      </Container>

      {/* INTERNSHIP */}
      <Container id="internship" className="py-5">
        <h2 className="text-warning mb-3">Internship</h2>
        <Card bg="dark" text="light" className="shadow border-warning">
          <Card.Body>
            <p><strong className="text-warning">Company:</strong> Prodigy Infotech</p>
            <p><strong className="text-warning">Role:</strong> Software Developer Intern</p>
            <ul>
              <li>Worked on Java-based backend logic and RESTful API development.</li>
              <li>Implemented CRUD operations and validation.</li>
              <li>Collaborated in MERN stack modules.</li>
              <li>Gained experience in real-world software workflows.</li>
            </ul>
          </Card.Body>
        </Card>
      </Container>

      {/* EDUCATION */}
      <Container id="education" className="py-5">
        <h2 className="text-warning mb-3">Education</h2>

        <Card bg="dark" text="light" className="shadow border-warning mb-3">
          <Card.Body>
            <strong>B.Tech – Information Technology</strong><br />
            3rd Year Undergraduate Student
          </Card.Body>
        </Card>

        <Card bg="dark" text="light" className="shadow border-warning">
          <Card.Body>
            <strong>Maxwell Matriculation Higher Secondary School</strong><br />
            Thanjavur, Tamil Nadu
            <ul className="mt-2">
              <li><strong>12th:</strong> 80%</li>
              <li><strong>10th:</strong> 80%</li>
            </ul>
          </Card.Body>
        </Card>
      </Container>

      {/* CONTACT */}
      <Container id="contact" className="py-5">
        <h2 className="text-warning mb-3">Contact</h2>
        <Card bg="dark" text="light" className="shadow border-warning">
          <Card.Body>
            <p>Email: your-email@gmail.com</p>
            <p>GitHub: github.com/yourusername</p>
            <p>LinkedIn: linkedin.com/in/yourprofile</p>
          </Card.Body>
        </Card>
      </Container>

      {/* FOOTER */}
      <footer className="text-center py-3 bg-dark text-warning">
        © 2026 Dharmasamvarthni | Designed & Built by Me
      </footer>

    </div>
  );
}
