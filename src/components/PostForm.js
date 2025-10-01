import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { apiAddPost } from '../store/posts/thunks';
import { Form, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function PostForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const [form, setForm] = useState({ title: '', description: '', image: '', category: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return;
    const newPost = {
      ...form,
      date: new Date().toISOString(),
      author: user ? user.username : 'anonymous',
      popularity: 0,
    };
    apiAddPost(dispatch, newPost);
    navigate('/');
  };

  return (
    <div className="container">
      <Card className="p-3">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </Form.Group>
          <Button type="submit" variant="success">Add Post</Button>
        </Form>
      </Card>
    </div>
  );
} 