import { Container, Navbar, Button } from 'react-bootstrap';
import { FaSignOutAlt } from 'react-icons/fa';

export default function AppNavbar({ onLogout }) {
  return (
    <Navbar bg="white" className="shadow-sm py-3">
      <Container>
        <Navbar.Brand className="fw-bold">To-Do App</Navbar.Brand>
        <Button variant="outline-danger" onClick={onLogout}>
          <FaSignOutAlt className="me-2" />
          Logout
        </Button>
      </Container>
    </Navbar>
  );
}