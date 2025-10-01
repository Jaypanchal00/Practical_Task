import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { apiFetchPosts } from '../store/posts/thunks';
import PostDetails from './PostDetails';
import { Row, Col, Form } from 'react-bootstrap';

export default function PostList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.posts);

  const [sortBy, setSortBy] = useState('date');
  const [category, setCategory] = useState('All');
  const [author, setAuthor] = useState('All');

  useEffect(() => {
    apiFetchPosts(dispatch);
  }, [dispatch]);

  const categories = useMemo(() => ['All', ...Array.from(new Set(items.map(p => p.category)))], [items]);
  const authors = useMemo(() => ['All', ...Array.from(new Set(items.map(p => p.author)))], [items]);

  const filtered = useMemo(() => {
    let list = [...items];
    if (category !== 'All') list = list.filter(p => p.category === category);
    if (author !== 'All') list = list.filter(p => p.author === author);
    if (sortBy === 'date') list.sort((a,b) => new Date(b.date) - new Date(a.date));
    if (sortBy === 'popularity') list.sort((a,b) => (b.popularity || 0) - (a.popularity || 0));
    return list;
  }, [items, sortBy, category, author]);

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container text-danger">{error}</div>;

  return (
    <div className="container">
      <Row className="mb-3">
        <Col md={3}>
          <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Sort by Date</option>
            <option value="popularity">Sort by Popularity</option>
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select value={author} onChange={(e) => setAuthor(e.target.value)}>
            {authors.map(a => <option key={a} value={a}>{a}</option>)}
          </Form.Select>
        </Col>
      </Row>
      <Row>
        {filtered.map(post => (
          <Col md={6} key={post.id} className="mb-4">
            <PostDetails post={post} />
          </Col>
        ))}
      </Row>
    </div>
  );
} 