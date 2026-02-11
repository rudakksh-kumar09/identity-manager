import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function Account() {
  const { currentUser, logout, updateProfile } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  // Handle starting edit mode
  const startEdit = () => {
    setEditName(currentUser.name);
    setEditEmail(currentUser.email);
    setEditMode(true);
    setMessage('');
    console.log('Starting edit mode');
  };

  // Handle canceling edit mode
  const cancelEdit = () => {
    setEditMode(false);
    setEditName('');
    setEditEmail('');
    setMessage('');
    console.log('Canceling edit mode');
  };

  // Handle saving changes
  const saveChanges = (e) => {
    e.preventDefault();
    
    if (!editName.trim() || !editEmail.trim()) {
      setMessage('Please fill in all fields');
      setMessageType('error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editEmail)) {
      setMessage('Please enter a valid email address');
      setMessageType('error');
      return;
    }

    // Check for changes
    const hasChanges = editName.trim() !== currentUser.name || editEmail.trim() !== currentUser.email;
    
    if (!hasChanges) {
      setEditMode(false);
      return;
    }

    const result = updateProfile({
      name: editName.trim(),
      email: editEmail.trim()
    });

    if (result.success) {
      setMessage(result.message);
      setMessageType('success');
      setEditMode(false);
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage(result.message);
      setMessageType('error');
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (!currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h3 className="mb-0">Account Dashboard</h3>
              <button 
                className="btn btn-outline-danger btn-sm"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
            
            <div className="card-body">
              {message && (
                <div className={`alert ${messageType === 'success' ? 'alert-success' : 'alert-danger'}`} role="alert">
                  {message}
                </div>
              )}

              {editMode ? (
                <form onSubmit={saveChanges}>
                  <div className="mb-3">
                    <label htmlFor="editName" className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="editName"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="editEmail" className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="editEmail"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-success">
                      Save Changes
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <div className="form-control-plaintext border rounded p-2 bg-light">
                      {currentUser.name}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <div className="form-control-plaintext border rounded p-2 bg-light">
                      {currentUser.email}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">User ID</label>
                    <div className="form-control-plaintext border rounded p-2 bg-light">
                      {currentUser.id}
                    </div>
                    <div className="form-text">This is your unique user identifier.</div>
                  </div>

                  <button 
                    className="btn btn-primary"
                    onClick={startEdit}
                  >
                    Edit Profile
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Additional user information section */}
          <div className="card mt-4">
            <div className="card-body">
              <h5 className="card-title">Account Information</h5>
              <div className="row">
                <div className="col-sm-6">
                  <p className="text-muted mb-1">Account Status:</p>
                  <p className="text-success fs-6 fw-semibold">Active</p>
                </div>
                <div className="col-sm-6">
                  <p className="text-muted mb-1">Member Since:</p>
                  <p className="fs-6">
                    {new Date(currentUser.id).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;