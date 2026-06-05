import { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import DashboardLayout from '../components/DashboardLayout';
import { createUser, deleteUser, getAllUsers, updateUser } from '../services/userService';

const DashboardAdmin = () => {
  const [user, setUser] = useState({
    name: 'Loading...',
    title: 'Admin',
    icon: 'fa-user',
    color: 'var(--primary)'
  });

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'PLAYER',
    sportNames: ''
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser({
        name: parsedUser.name,
        title: 'Super Admin',
        icon: 'fa-user',
        color: 'var(--primary)'
      });
    }
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getAllUsers();
      setUsers(data);
    } catch (error) {
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setModalMode('add');
    setFormData({ name: '', email: '', password: '', role: 'PLAYER', sportNames: '' });
    setShowModal(true);
  };

  const openEditModal = (userToEdit) => {
    setModalMode('edit');
    setCurrentUser(userToEdit);
    setFormData({
      name: userToEdit.name,
      email: userToEdit.email,
      password: '', // Leave blank to keep unchanged
      role: userToEdit.role,
      sportNames: userToEdit.sports ? userToEdit.sports.join(', ') : ''
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Invalid email format');
      return;
    }

    if (modalMode === 'add') {
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
      if (!passwordRegex.test(formData.password)) {
        toast.error('Password must be at least 8 characters, with at least one letter and one number');
        return;
      }
    }

    try {
      const payload = {
        ...formData,
        sportNames: formData.sportNames.split(',').map(s => s.trim()).filter(s => s.length > 0)
      };

      if (modalMode === 'add') {
        await createUser(payload);
        toast.success('User created successfully');
      } else {
        await updateUser(currentUser.id, payload);
        toast.success('User updated successfully');
      }
      setShowModal(false);
      fetchUsers();
    } catch (error) {
      toast.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        toast.success('User deleted successfully');
        fetchUsers();
      } catch (error) {
        toast.error(error);
      }
    }
  };

  const sidebarItems = [
    { label: 'Dashboard', icon: 'fa-chart-pie', active: true },
    { label: 'User Management', icon: 'fa-users' },
    { label: 'Sports Categories', icon: 'fa-medal' },
    { label: 'Schedules', icon: 'fa-calendar-check' },
    { label: 'Settings', icon: 'fa-gear' }
  ];

  return (
    <DashboardLayout role="Admin" user={user} sidebarItems={sidebarItems}>
      <div className="dashboard-header">
        <h2>User Management</h2>
        <button className="btn btn-primary" onClick={openAddModal}>
          <i className="fa-solid fa-plus"></i> Add New User
        </button>
      </div>

      <div className="glass-card">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>Loading users...</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-muted)' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '1rem' }}>Name</th>
                <th style={{ padding: '1rem' }}>Email</th>
                <th style={{ padding: '1rem' }}>Role</th>
                <th style={{ padding: '1rem' }}>Sports</th>
                <th style={{ padding: '1rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.filter(u => u.role !== 'ADMIN').map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <td style={{ padding: '1rem', color: 'var(--text)' }}>{u.name}</td>
                  <td style={{ padding: '1rem' }}>{u.email}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      background: u.role === 'ADMIN' ? 'rgba(67, 97, 238, 0.2)' :
                        u.role === 'COACH' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                      color: u.role === 'ADMIN' ? 'var(--primary)' :
                        u.role === 'COACH' ? 'var(--warning)' : 'var(--success)',
                      padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem'
                    }}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>{u.sports ? u.sports.join(', ') : '-'}</td>
                  <td style={{ padding: '1rem' }}>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', marginRight: '0.5rem' }} onClick={() => openEditModal(u)}>
                      <i className="fa-solid fa-pen"></i>
                    </button>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={() => handleDelete(u.id)}>
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '500px', position: 'relative' }}>
            <button onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'var(--text)', fontSize: '1.2rem', cursor: 'pointer' }}>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <h3 style={{ marginBottom: '1.5rem' }}>{modalMode === 'add' ? 'Add New User' : 'Edit User'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" name="email" value={formData.email} onChange={handleInputChange} required />
              </div>
              {modalMode === 'add' && (
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" name="password" value={formData.password} onChange={handleInputChange} required />
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Role</label>
                <select className="form-control" name="role" value={formData.role} onChange={handleInputChange} style={{ color: 'var(--text)' }}>
                  <option value="PLAYER" style={{ color: 'black' }}>Player</option>
                  <option value="COACH" style={{ color: 'black' }}>Coach</option>
                  <option value="ADMIN" style={{ color: 'black' }}>Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Sports (Comma separated)</label>
                <input type="text" className="form-control" name="sportNames" value={formData.sportNames} onChange={handleInputChange} placeholder="Cricket, Football" />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                {modalMode === 'add' ? 'Create User' : 'Update User'}
              </button>
            </form>
          </div>
        </div>
      )}
      <ToastContainer />
    </DashboardLayout>
  );
};

export default DashboardAdmin;