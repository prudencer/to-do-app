import { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, InputGroup } from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import AppNavbar from '../components/AppNavbar';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [variant, setVariant] = useState('danger');
  const navigate = useNavigate();

  const username = localStorage.getItem('username') || 'User';

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (error) {
      if (error.response?.status === 401) {
        handleLogout();
      } else {
        setVariant('danger');
        setMessage('Failed to fetch tasks');
      }
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, { text });
        setVariant('success');
        setMessage('Task updated successfully');
        setEditingId(null);
      } else {
        await api.post('/tasks', { text });
        setVariant('success');
        setMessage('Task added successfully');
      }

      setText('');
      fetchTasks();
    } catch (error) {
      setVariant('danger');
      setMessage(error.response?.data?.message || 'Request failed');
    }
  };

  const handleEdit = (task) => {
    setText(task.text);
    setEditingId(task._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setVariant('success');
      setMessage('Task deleted successfully');
      fetchTasks();
    } catch (error) {
      setVariant('danger');
      setMessage(error.response?.data?.message || 'Delete failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <div className="tasks-page">
      <AppNavbar onLogout={handleLogout} />

      <Container className="py-4">
        <Row className="mb-4">
          <Col>
            <h2 className="fw-bold">Hello, {username}</h2>
            <p className="text-muted">Manage your daily tasks easily.</p>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col lg={8}>
            <Card className="shadow-sm border-0 rounded-4">
              <Card.Body className="p-4">
                <h4 className="mb-3">{editingId ? 'Edit Task' : 'Add a New Task'}</h4>

                {message && <Alert variant={variant}>{message}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <InputGroup>
                    <Form.Control
                      type="text"
                      placeholder="Enter your task..."
                      value={text}
                      maxLength={140}
                      onChange={(e) => setText(e.target.value)}
                      required
                    />
                    <Button type="submit">
                      <FaPlus className="me-2" />
                      {editingId ? 'Update' : 'Add'}
                    </Button>
                  </InputGroup>
                  <small className="text-muted">{text.length}/140 characters</small>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          {tasks.length === 0 ? (
            <Col>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body className="text-center py-5 text-muted">
                  No tasks yet. Add your first task.
                </Card.Body>
              </Card>
            </Col>
          ) : (
            tasks.map((task) => (
              <Col xs={12} md={6} lg={4} className="mb-4" key={task._id}>
                <Card className="h-100 shadow-sm border-0 rounded-4 task-card">
                  <Card.Body className="d-flex flex-column">
                    <Card.Text className="flex-grow-1">{task.text}</Card.Text>
                    <div className="d-flex gap-2 mt-3">
                      <Button
                        variant="outline-primary"
                        className="w-100"
                        onClick={() => handleEdit(task)}
                      >
                        <FaEdit className="me-2" />
                        Edit
                      </Button>
                      <Button
                        variant="outline-danger"
                        className="w-100"
                        onClick={() => handleDelete(task._id)}
                      >
                        <FaTrash className="me-2" />
                        Delete
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>
      </Container>
    </div>
  );
}