import { useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!message.trim()) {
      setError("Please paste a message first!");
      return;
    }

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('http://localhost:3000/api/check-text', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong communicating with the server.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <main className="card">
        <h1>Is This a Scam?</h1>
        <p className="subtitle">Paste a suspicious text message or email below to check if it's safe.</p>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste your message here..."
          disabled={isLoading}
        />

        {error && <p className="error-text">{error}</p>}

        <button 
          onClick={handleCheck} 
          disabled={isLoading}
          className={isLoading ? 'loading' : ''}
        >
          {isLoading ? 'Checking...' : 'Check Message'}
        </button>

        {result && (
          <div className={`result-box ${result.status.toLowerCase()}`}>
            <h2>{result.status}</h2>
            <p>{result.explanation}</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;