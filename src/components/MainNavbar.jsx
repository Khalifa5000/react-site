import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "./MainNavbar.css"; // CSS خاص بالناف بار

export default function MainNavbar() {
  return (
    <Navbar fixed="top" expand="lg" className="main-navbar" variant="light">
      <Container>
        {/* اللوجو / اسم الموقع */}
        <Navbar.Brand as={NavLink} to="/" className="brand">
          Roma
        </Navbar.Brand>

        {/* زر القائمة في الشاشات الصغيرة */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end className="nav-item">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" className="nav-item">
              About
            </Nav.Link>
            <Nav.Link as={NavLink} to="/menu" className="nav-item">
              Menu
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact" className="nav-item">
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

