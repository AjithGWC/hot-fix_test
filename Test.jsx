import React, { useState } from 'react';

const Test = () => {
  const [testStatus, setTestStatus] = useState('pending');
  const [testResults, setTestResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const [duration, setDuration] = useState(null);

  const runTests = () => {
    setLoading(true);
    setTestStatus('running');
    const startedAt = Date.now();

    // Simulate test execution
    setTimeout(() => {
      const results = [
        { name: 'Component Rendering', passed: true },
        { name: 'User Input Handling', passed: true },
        { name: 'State Management', passed: true },
        { name: 'API Integration', passed: false }
      ];
      setTestResults(results);
      setTestStatus('completed');
      setLoading(false);
      setDuration(Date.now() - startedAt);
    }, 2000);
  };

  const resetTests = () => {
    setTestStatus('pending');
    setTestResults([]);
    setDuration(null);
  };

  const passedCount = testResults.filter(r => r.passed).length;
  const totalCount = testResults.length;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '700px', margin: '0 auto' }}>
      <h1 style={{ color: '#2c3e50' }}>Test Dashboard</h1>
      
      <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '5px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button
            onClick={runTests}
            disabled={loading}
            style={{ padding: '12px 24px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold', opacity: loading ? 0.6 : 1 }}
          >
            {loading ? 'Running Tests...' : 'Run Tests'}
          </button>
          <button
            onClick={resetTests}
            style={{ padding: '12px 24px', backgroundColor: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Reset
          </button>
        </div>

        {testStatus === 'pending' && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#95a5a6' }}>
            <p>Click "Run Tests" to start testing</p>
          </div>
        )}

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#3498db', fontWeight: 'bold' }}>Testing in progress...</p>
            <div style={{ marginTop: '10px' }}>
              <span style={{ fontSize: '24px' }}>⏳</span>
            </div>
          </div>
        )}

        {testStatus === 'completed' && testResults.length > 0 && (
          <div>
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '4px', marginBottom: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#2c3e50' }}>Test Summary</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <p style={{ margin: '0 0 5px 0', color: '#95a5a6', fontSize: '14px' }}>Passed</p>
                  <p style={{ fontSize: '28px', margin: 0, color: '#27ae60', fontWeight: 'bold' }}>{passedCount}/{totalCount}</p>
                </div>
                <div>
                  <p style={{ margin: '0 0 5px 0', color: '#95a5a6', fontSize: '14px' }}>Status</p>
                  <p style={{ fontSize: '28px', margin: 0, color: passedCount === totalCount ? '#27ae60' : '#e74c3c', fontWeight: 'bold' }}>
                    {passedCount === totalCount ? '✓ Passed' : '✗ Failed'}
                  </p>
                </div>
              </div>
              {duration !== null && (
                <p style={{ marginTop: '15px', marginBottom: 0, color: '#95a5a6', fontSize: '12px' }}>
                  Completed in {(duration / 1000).toFixed(1)}s
                </p>
              )}
            </div>

            <h3 style={{ color: '#2c3e50', marginTop: '20px' }}>Test Results</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {testResults.map((test, index) => (
                <li key={index} style={{ display: 'flex', alignItems: 'center', padding: '15px', backgroundColor: 'white', marginBottom: '8px', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: `4px solid ${test.passed ? '#27ae60' : '#e74c3c'}` }}>
                  <span style={{ fontSize: '20px', marginRight: '12px' }}>{test.passed ? '✓' : '✗'}</span>
                  <span style={{ flex: 1, color: '#2c3e50' }}>{test.name}</span>
                  <span style={{ color: test.passed ? '#27ae60' : '#e74c3c', fontWeight: 'bold', fontSize: '12px' }}>
                    {test.passed ? 'PASSED' : 'FAILED'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Test;