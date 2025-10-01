import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { apiSignup } from '../store/auth/thunks';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password || password !== confirm) return;
    await apiSignup(dispatch, username, password);
    if (!error) navigate('/');
  };

  return (
    <div className="container" style={{ maxWidth: 480 }}>
      <Card className="p-3">
        <h3 className="mb-3">Sign up</h3>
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
          <Form.Group className="mb-3">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required isInvalid={confirm && confirm !== password} />
          </Form.Group>
          <Button type="submit" disabled={loading}>Create account</Button>
        </Form>
        <div className="mt-3">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </Card>
    </div>
  );
} 