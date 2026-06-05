import { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import DashboardLayout from '../components/DashboardLayout';
import { createUser, deleteUser, getUsersByRole, updateUser } from '../services/userService';

const DashboardCoach = () => {
  const [user, setUser] = useState({
    name: 'Loading...',
    title: 'Coach',
    icon: 'fa-user-tie',
    color: 'var(--success)'
  });

  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [currentPlayer, setCurrentPlayer] = useState(null);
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
        title: parsedUser.sportNames ? parsedUser.sportNames.join(', ') : 'Coach',
        icon: 'fa-user-tie',
        color: 'var(--success)'
      });
    }
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      setLoading(true);
      const data = await getUsersByRole('PLAYER');
      setPlayers(data);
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

  const openEditModal = (player) => {
    setModalMode('edit');
    setCurrentPlayer(player);
    setFormData({
      name: player.name,
      email: player.email,
      password: '', // Leave blank to keep unchanged
      role: 'PLAYER',
      sportNames: player.sports ? player.sports.join(', ') : '' // Note: Backend returns 'sports' list in UserRespDTO but we need to check if it matches
    });
    // Check if backend returns 'sports' as list of strings or objects. 
    // Based on UserRespDTO it is List<String> sports.
    // But let's be safe and check if it exists.
    const sportsStr = player.sports ? player.sports.join(', ') : '';
    setFormData(prev => ({ ...prev, sportNames: sportsStr }));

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
        toast.success('Player added successfully');
      } else {
        await updateUser(currentPlayer.id, payload);
        toast.success('Player updated successfully');
      }
      setShowModal(false);
      fetchPlayers();
    } catch (error) {
      toast.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this player?')) {
      try {
        await deleteUser(id);
        toast.success('Player removed successfully');
        fetchPlayers();
      } catch (error) {
        toast.error(error);
      }
    }
  };

  const sidebarItems = [
    { label: 'Dashboard', icon: 'fa-chart-line', active: true },
    { label: 'My Squad', icon: 'fa-people-group' },
    { label: 'Training Sessions', icon: 'fa-stopwatch' },
    { label: 'Performance Reports', icon: 'fa-clipboard-list' }
  ];

  return (
    <DashboardLayout role="Coach" user={user} sidebarItems={sidebarItems}>
      <div className="dashboard-header">
        <h2>My Squad</h2>
        <button className="btn btn-primary" onClick={openAddModal}>
          <i className="fa-solid fa-user-plus"></i> Add New Player
        </button>
      </div>

      <div className="card-grid">
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Squad Size</h3>
            <i className="fa-solid fa-users" style={{ color: 'var(--primary)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>{players.length}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Players Assigned</div>
        </div>
        {/* Other stats can be dynamic later */}
      </div>

      <div className="glass-card">
        <h3 style={{ marginBottom: '1.5rem' }}>Player List</h3>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>Loading players...</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-muted)' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '1rem' }}>Name</th>
                <th style={{ padding: '1rem' }}>Email</th>
                <th style={{ padding: '1rem' }}>Sport</th>
                <th style={{ padding: '1rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <td style={{ padding: '1rem', color: 'var(--text)' }}>{p.name}</td>
                  <td style={{ padding: '1rem' }}>{p.email}</td>
                  <td style={{ padding: '1rem' }}>{p.sports ? p.sports.join(', ') : '-'}</td>
                  <td style={{ padding: '1rem' }}>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', marginRight: '0.5rem' }} onClick={() => openEditModal(p)}>
                      <i className="fa-solid fa-pen"></i>
                    </button>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={() => handleDelete(p.id)}>
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {players.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ padding: '2rem', textAlign: 'center' }}>No players found. Add one to get started!</td>
                </tr>
              )}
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
            <h3 style={{ marginBottom: '1.5rem' }}>{modalMode === 'add' ? 'Add New Player' : 'Edit Player'}</h3>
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
                <label className="form-label">Sports (Comma separated)</label>
                <input type="text" className="form-control" name="sportNames" value={formData.sportNames} onChange={handleInputChange} placeholder="Cricket, Football" />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                {modalMode === 'add' ? 'Add Player' : 'Update Player'}
              </button>
            </form>
          </div>
        </div>
      )}
      <ToastContainer />
    </DashboardLayout>
  );
};

export default DashboardCoach;
