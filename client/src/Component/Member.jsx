
import React, { useState } from 'react';
import {
  loginUser,
  registerUser
} from '../Server/Api.js';

const Member = () => {
  const [tab, setTab] = useState('login');

  const [auth, setAuth] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);

  const onAuthChange = (e) => {
    setAuth({
      ...auth,
      [e.target.name]: e.target.value
    });
  };

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginUser({
        email: auth.email,
        password: auth.password
      });

      alert(res.data?.message || 'Login successful!');

    } catch (error) {
      console.error(
        'Login Error:',
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        'Login failed. Please check your details.'
      );

    } finally {
      setLoading(false);
    }
  };

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    if (
      !auth.name.trim() ||
      !auth.email.trim() ||
      !auth.phone.trim() ||
      !auth.password
    ) {
      return alert('Please fill in all registration fields.');
    }

    setLoading(true);

    try {
      const res = await registerUser(auth);

      alert(res.data?.message || 'Registration successful!');

      setAuth({
        name: '',
        email: '',
        phone: '',
        password: ''
      });

      setTab('login');

    } catch (error) {
      console.error(
        'Register Error:',
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        'Registration failed.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="member-page">

      <div className="member-left">
        <img
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800"
          alt="Community members"
          className="member-photo"
        />
      </div>

      <div className="member-right">

        <div className="member-logo">
          <span>🌿 NOURISH</span>EARTH
        </div>

        <h1 className="member-title">
          Welcome to Our Community
          <br />
          Be a Part of Our Mission
        </h1>

        {/* LOGIN AND REGISTER TABS */}
        <div className="member-tabs">

          <button
            type="button"
            onClick={() => setTab('login')}
            className={`tab-btn ${
              tab === 'login' ? 'active' : ''
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setTab('register')}
            className={`tab-btn ${
              tab === 'register' ? 'active' : ''
            }`}
          >
            Register
          </button>

        </div>

        {/* LOGIN FORM */}
        {tab === 'login' && (
          <form onSubmit={handleLogin}>

            <label className="label-text">
              Email
            </label>

            <input
              name="email"
              type="email"
              value={auth.email}
              onChange={onAuthChange}
              placeholder="Email"
              className="input-field"
              required
            />

            <div style={{ marginTop: '10px' }}>

              <label className="label-text">
                Password
              </label>

              <input
                name="password"
                type="password"
                value={auth.password}
                onChange={onAuthChange}
                placeholder="Password"
                className="input-field"
                required
              />

            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Please wait...' : 'Login →'}
            </button>

          </form>
        )}

        {/* REGISTER FORM */}
        {tab === 'register' && (
          <form onSubmit={handleRegister}>

            <label className="label-text">
              Name
            </label>

            <input
              name="name"
              value={auth.name}
              onChange={onAuthChange}
              placeholder="Full Name"
              className="input-field"
              required
            />

            <div style={{ marginTop: '10px' }}>

              <label className="label-text">
                Email
              </label>

              <input
                name="email"
                type="email"
                value={auth.email}
                onChange={onAuthChange}
                placeholder="Email"
                className="input-field"
                required
              />

            </div>

            <div style={{ marginTop: '10px' }}>

              <label className="label-text">
                Phone
              </label>

              <input
                name="phone"
                type="tel"
                value={auth.phone}
                onChange={onAuthChange}
                placeholder="Phone"
                className="input-field"
                required
              />

            </div>

            <div style={{ marginTop: '10px' }}>

              <label className="label-text">
                Password
              </label>

              <input
                name="password"
                type="password"
                value={auth.password}
                onChange={onAuthChange}
                placeholder="Password"
                className="input-field"
                required
              />

            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Please wait...' : 'Register →'}
            </button>

          </form>
        )}

      </div>
    </div>
  );
};

export default Member;
