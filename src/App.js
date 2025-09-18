// src/App.js
import React, { useState } from 'react';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleHumanize = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setOutputText('');

    try {
      // We'll connect to backend here soon
      const response = await fetch('/api/humanize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText })
      });

      const data = await response.json();
      setOutputText(data.humanized || 'Something went wrong.');
    } catch (err) {
      setOutputText('Error connecting to server.');
      console.error(err);
    }

    setIsLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputText);
    alert('Copied to clipboard!');
  };

  return (
    <div className="App">
      <h1>🎓 AI Humanizer for Students</h1>
      <p>Paste your AI-generated text. We’ll make it sound like you wrote it.</p>

      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Paste your AI essay, summary, or paragraph here..."
        rows="6"
      />

      <button onClick={handleHumanize} disabled={isLoading}>
        {isLoading ? 'Humanizing...' : '✨ Humanize This!'}
      </button>

      {isLoading && <div className="loader">Thinking... ⏳</div>}

      {outputText && (
        <>
          <h3>Your Humanized Text:</h3>
          <textarea
            value={outputText}
            readOnly
            rows="6"
          />
          <button onClick={copyToClipboard}>📋 Copy to Clipboard</button>
        </>
      )}

      <footer>
        <p>🔒 Free & Private — No text is stored. Made for students.</p>
      </footer>
    </div>
  );
}

export default App;