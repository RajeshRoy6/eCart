import React, { useEffect, useState, useContext } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import UserContext from '../context/UserContext';

const BASE_URL = "http://localhost:8181/users";

const Users = () => {
  const { register, handleSubmit, reset } = useForm();
  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [message, setMessage] = useState('');
  const { currentUser } = useContext(UserContext);

  const isAdmin = currentUser?.role === 'admin';

  const fetchUsers = async () => {
    try {
      const res = await axios.get(BASE_URL);
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const onUserFormSubmit = async (formDataObj) => {
    try {
      if (editUserId) {
        await axios.put(`${BASE_URL}/${editUserId}`, formDataObj);
        setMessage("User updated successfully");
      } else {
        await axios.post(BASE_URL, formDataObj);
        setMessage("User created successfully");
      }
      fetchUsers();
      reset();
      setEditUserId(null);
    } catch (error) {
      setMessage("Error saving user");
      console.error("Error saving user:", error);
    }
  };

  const handleEdit = (user) => {
    if (!isAdmin) return;
    setEditUserId(user.id);
    reset(user);
    setMessage('');
  };

  const handleDelete = async (id) => {
    if (!isAdmin) return;
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`${BASE_URL}/${id}`);
        fetchUsers();
        setMessage("User deleted successfully");
      } catch (error) {
        setMessage("Error deleting user");
        console.error("Error deleting user:", error);
      }
    }
  };
 
const filteredUsers = users.filter(user =>
  user.name.toLowerCase().startsWith(searchTerm.toLowerCase())
);

  return (
    <div style={{ backgroundColor: '#f1f3f5', minHeight: '100vh', paddingTop: '.5rem' }}>
      <div className="container mt-3">
        <div className="row">
          {/* Form Section - Only for Admin */}
         {isAdmin && (
  <div className="col-md-4">
    <div className="p-4 rounded-4 shadow-lg bg-gradient" style={{ background: 'linear-gradient(135deg, #e0f7fa, #f1f8e9)' }}>
      <h4 className="mb-4 text-center text-dark border-bottom pb-2">
        <i className="bi bi-person-plus-fill me-2"></i>
        {editUserId ? 'Update User' : 'Add User'}
      </h4>

      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSubmit(onUserFormSubmit)}>
        <div className="mb-3">
          <label className="form-label">
            <i className="bi bi-person-fill me-2"></i>User Name:
          </label>
          <input
            {...register('name')}
            type="text"
            className="form-control shadow-sm"
            placeholder="Enter name"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            <i className="bi bi-envelope-fill me-2"></i>User Email:
          </label>
          <input
            {...register('email')}
            type="email"
            className="form-control shadow-sm"
            placeholder="Enter email"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            <i className="bi bi-geo-alt-fill me-2"></i>User Address:
          </label>
          <input
            {...register('address')}
            type="text"
            className="form-control shadow-sm"
            placeholder="Enter address"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            <i className="bi bi-person-badge-fill me-2"></i>Role:
          </label>
          <select {...register('role')} className="form-select shadow-sm" required>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button
          type="submit"
          className={`btn ${editUserId ? 'btn-warning' : 'btn-primary'} col-12`}
        >
          {editUserId ? 'Update User' : 'Add User'}
        </button>
      </form>
    </div>
  </div>
)}


          {/* Table Section */}
          <div className={`col-md-${isAdmin ? '8' : '12'} g-3`}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">User List</h4>
              <div className="input-group w-25">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
              </div>
            </div>
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th className="col-1">Id</th>
                  <th className="col-3">Name</th>
                  <th className="col-3">Email</th>
                  <th className="col-3">Address</th>
                  <th className="col-1">Role</th>
                  {isAdmin && <th className="col-1">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.address}</td>
                    <td>{user.role}</td>
                    {isAdmin && (
                      <td>
                        <i
                          className="bi bi-pencil-square me-3 text-primary"
                          title="Edit"
                          onClick={() => handleEdit(user)}
                          style={{ cursor: 'pointer' }}
                        ></i>
                        <i
                          className="bi bi-trash text-danger"
                          title="Delete"
                          onClick={() => handleDelete(user.id)}
                          style={{ cursor: 'pointer' }}
                        ></i>
                      </td>
                    )}
                  </tr>
                ))}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={isAdmin ? 6 : 5} className="text-center text-muted">
                      No users found for "{searchTerm}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
