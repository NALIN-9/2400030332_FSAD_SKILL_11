import React from 'react';
import { Link } from 'react-router-dom';
import './components.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1>Data Fetching Dashboard</h1>
      <p className="dashboard-subtitle">
        Click on the links below to view different data fetching implementations.
      </p>
      <div className="card-grid">
        <Link to="/local-users" className="nav-card">
          <h2>Local Users</h2>
          <p>Local JSON, fetch API</p>
        </Link>
        <Link to="/api-users" className="nav-card">
          <h2>Users API</h2>
          <p>JSONPlaceholder, fetch API</p>
        </Link>
        <Link to="/fake-posts" className="nav-card">
          <h2>Fake API Posts</h2>
          <p>FakeStore API, Axios</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
