import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { apiLogin } from '../store/auth/thunks';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((s) => s.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await apiLogin(dispatch, username, password);
    if (!error) {
      navigate('/');
    }
  };

  return (
    <div className="container" style={{ maxWidth: 480 }}>
      <Card className="p-3">
        <h3 className="mb-3">Sign in</h3>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control value={username} onChange={(e) => setUsername(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </Form.Group>
          <Button type="submit" disabled={loading}>Sign in</Button>
        </Form>
      </Card>
    </div>
  );
} 