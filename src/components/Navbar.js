import React from 'react';
import { Navbar as BsNavbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/auth/actions';

export default function Navbar() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <BsNavbar.Brand as={Link} to="/">Blog</BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Posts</Nav.Link>
            <Nav.Link as={Link} to="/new">New Post</Nav.Link>
          </Nav>
          <Nav>
            {user ? (
              <>
                <Nav.Link disabled>Hi, {user.username}</Nav.Link>
                <Button variant="outline-light" size="sm" onClick={handleLogout}>Sign out</Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Sign in</Nav.Link>
                <Nav.Link as={Link} to="/signup">Sign up</Nav.Link>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
} 