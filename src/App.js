// src/App.js
import React, { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');

  return (
    <div className="app-container">
      <h1>Letter Counter</h1>
      <textarea
        placeholder="Type here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Letter Count: <strong>{text.replace(/[^a-zA-Z]/g, '').length}</strong></p>
    </div>
  );
}

export default App;