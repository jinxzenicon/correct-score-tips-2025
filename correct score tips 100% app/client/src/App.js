import React, { useState } from 'react';

function App() {
  const [token, setToken] = useState('');
  const [odds, setOdds] = useState('');
  const [prediction, setPrediction] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.token) setToken(data.token);
    else alert('Login failed');
  };

  const getOdds = async () => {
    const res = await fetch('/api/odds');
    const data = await res.json();
    setOdds(JSON.stringify(data));
  };

  const getPrediction = async () => {
    const res = await fetch('/api/predict', { method: 'POST' });
    const data = await res.json();
    setPrediction(JSON.stringify(data));
  };

  return (
    <div className="App">
      <h1>Betting Prediction App</h1>
      {!token ? (
        <div>
          <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <button onClick={login}>Login</button>
        </div>
      ) : (
        <>
          <button onClick={getOdds}>Get Odds</button>
          <div>Odds: {odds}</div>
          <button onClick={getPrediction}>Get Prediction</button>
          <div>Prediction: {prediction}</div>
        </>
      )}
    </div>
  );
}

export default App;
