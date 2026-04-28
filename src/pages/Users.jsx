import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'FARMER' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const resp = await api.get('/users');
      setUsers(resp.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/users/${editingId}`, formData);
      } else {
        await api.post('/users', formData);
      }
      setFormData({ name: '', email: '', password: '', role: 'FARMER' });
      setEditingId(null);
      fetchUsers();
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to save user');
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setFormData({ name: user.name, email: user.email, password: '', role: user.role });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await api.delete(`/users/${id}`);
        fetchUsers();
      } catch (err) {
      console.error(err);
        setError('Failed to delete user');
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', password: '', role: 'FARMER' });
  };

  return (
    <div style={{ maxWidth: 800, margin: '20px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>User Management</h2>
      {error && <div style={{ color: 'red', marginBottom: 15 }}>{error}</div>}

      <div style={{ border: '1px solid #ddd', padding: 20, marginBottom: 20, borderRadius: 5 }}>
        <h3>{editingId ? 'Edit User' : 'Add User'}</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleInputChange} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} required />
          <input type="password" name="password" placeholder={editingId ? "New Password (optional)" : "Password"} value={formData.password} onChange={handleInputChange} required={!editingId} />
          <select name="role" value={formData.role} onChange={handleInputChange}>
            <option value="FARMER">FARMER</option>
            <option value="EXPERT">EXPERT</option>
            <option value="ADMIN">ADMIN</option>
          </select>
          <button type="submit" style={{ background: '#00b894', color: '#fff', border: 'none', padding: '8px 16px', cursor: 'pointer' }}>
            {editingId ? 'Update' : 'Add User'}
          </button>
          {editingId && <button type="button" onClick={cancelEdit} style={{ background: '#aaa', color: '#fff', border: 'none', padding: '8px 16px', cursor: 'pointer' }}>Cancel</button>}
        </form>
      </div>

      {loading ? <p>Loading users...</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f6fa', textAlign: 'left' }}>
              <th style={{ padding: 10, borderBottom: '2px solid #ddd' }}>ID</th>
              <th style={{ padding: 10, borderBottom: '2px solid #ddd' }}>Name</th>
              <th style={{ padding: 10, borderBottom: '2px solid #ddd' }}>Email</th>
              <th style={{ padding: 10, borderBottom: '2px solid #ddd' }}>Role</th>
              <th style={{ padding: 10, borderBottom: '2px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td style={{ padding: 10, borderBottom: '1px solid #eee' }}>{u.id}</td>
                <td style={{ padding: 10, borderBottom: '1px solid #eee' }}>{u.name}</td>
                <td style={{ padding: 10, borderBottom: '1px solid #eee' }}>{u.email}</td>
                <td style={{ padding: 10, borderBottom: '1px solid #eee' }}>{u.role}</td>
                <td style={{ padding: 10, borderBottom: '1px solid #eee' }}>
                  <button onClick={() => handleEdit(u)} style={{ marginRight: 10, color: 'blue', border: 'none', background: 'none', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleDelete(u.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
                </td>
              </tr>
            ))}
            {users.length === 0 && <tr><td colSpan="5" style={{ padding: 20, textAlign: 'center' }}>No users found.</td></tr>}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Users;
