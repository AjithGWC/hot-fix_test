import React, { useState } from 'react';

const Home = () => {
  const [userName, setUserName] = useState('User');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ backgroundColor: '#2c3e50', color: 'white', padding: '20px', borderRadius: '5px', marginBottom: '20px' }}>
        <h1>Welcome to Home</h1>
        <p>Hello, {userName}! 👋</p>
      </header>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Enter your name" 
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc', marginRight: '10px' }}
        />
      </div>

      <nav style={{ backgroundColor: '#ecf0f1', padding: '15px', borderRadius: '5px', marginBottom: '20px' }}>
        <h3>Navigation</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li><a href="#home" style={{ color: '#3498db', textDecoration: 'none', marginRight: '15px' }}>Home</a></li>
          <li><a href="#sample" style={{ color: '#3498db', textDecoration: 'none', marginRight: '15px' }}>Sample</a></li>
          <li><a href="#test" style={{ color: '#3498db', textDecoration: 'none' }}>Test</a></li>
        </ul>
      </nav>

      <section style={{ backgroundColor: '#ecf0f1', padding: '20px', borderRadius: '5px' }}>
        <h2>Quick Stats</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>Total Views</h4>
            <p style={{ fontSize: '24px', margin: 0, color: '#3498db' }}>1,234</p>
          </div>
          <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>Active Users</h4>
            <p style={{ fontSize: '24px', margin: 0, color: '#27ae60' }}>567</p>
          </div>
        </div>
      </section>

      <footer style={{ marginTop: '20px', textAlign: 'center', color: '#95a5a6', fontSize: '12px' }}>
        Last updated: {new Date().toLocaleDateString()}
      </footer>
    </div>
  );
};

export default Home;