import React, { useState } from 'react';
import { Card, Button, Modal, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { apiDeletePost, apiUpdatePost } from '../store/posts/thunks';

export default function PostDetails({ post }) {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    title: post.title,
    description: post.description,
    image: post.image,
    category: post.category,
    date: post.date,
    author: post.author,
    popularity: post.popularity || 0,
  });

  const canEdit = user && user.username === post.author;

  const handleDelete = () => {
    if (!canEdit) return;
    apiDeletePost(dispatch, post.id);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return;
    apiUpdatePost(dispatch, post.id, form);
    setShow(false);
  };

  return (
    <Card>
      {post.image && <Card.Img variant="top" src={post.image} alt={post.title} />}
      <Card.Body>
        <Card.Title>{post.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{new Date(post.date).toLocaleString()} • {post.category}</Card.Subtitle>
        <Card.Text>{post.description}</Card.Text>
        <div className="d-flex gap-2">
          {canEdit && (
            <>
              <Button variant="primary" onClick={() => setShow(true)}>Edit</Button>
              <Button variant="danger" onClick={handleDelete}>Delete</Button>
            </>
          )}
        </div>
      </Card.Body>

      <Modal show={show} onHide={() => setShow(false)}>
        <Form onSubmit={handleSave}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Post</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShow(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Save</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Card>
  );
} 