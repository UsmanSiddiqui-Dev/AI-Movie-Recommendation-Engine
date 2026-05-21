import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

function NavBar() {
  return (
    <Navbar expand="lg" style={{ backgroundColor: '#1a0533' }} variant="dark" collapseOnSelect>
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '700', color: '#a78bfa', fontSize: '1.4rem' }}>
            CINEIQ
          </Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <LinkContainer to="/">
              <Nav.Link>
                <i className="fa-solid fa-home"></i>&nbsp; Home
              </Nav.Link>
            </LinkContainer>
            <LinkContainer to="/overview">
              <Nav.Link>
                <i className="fa-solid fa-clipboard-question"></i>&nbsp; Project Details
              </Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
