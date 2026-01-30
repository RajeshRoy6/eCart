import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import UserContext from '../context/UserContext'; // import your context

const BASE_URL = 'http://localhost:8181/users';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { loginUser } = useContext(UserContext); // use context method

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.get(`${BASE_URL}?email=${email}&password=${password}`);
            if (res.data.length > 0) {
                const user = res.data[0];
                loginUser(user); // store in context + localStorage
                navigate('/'); // redirect
            } else {
                alert('Invalid credentials');
            }
        } catch (error) {
            console.error('Login error:', error);
        }
    };

    return (
        <div style={{ backgroundColor: '#f1f3f5', minHeight: '100vh', paddingTop: '2rem' }}>
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-4 border rounded p-4 shadow bg-light">
                        <h4 className="mb-3 text-center">Login</h4>
                        <form onSubmit={handleLogin}>
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-primary col-12">Login</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
