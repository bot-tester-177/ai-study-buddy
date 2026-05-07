import React, { useState } from 'react';
import './App.css';
import Upload from './components/Upload';
import Generate from './components/Generate';
import Chat from './components/Chat';

type Tab = 'upload' | 'generate' | 'chat';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('upload');
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);

  return (
    <div className="App">
      <header className="App-header">
        <h1>📚 AI Study Buddy</h1>
        <p>Transform your course materials into personalized study resources</p>
      </header>

      <nav className="nav-tabs">
        <button
          className={`nav-button ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          📄 Upload Materials
        </button>
        <button
          className={`nav-button ${activeTab === 'generate' ? 'active' : ''}`}
          onClick={() => setActiveTab('generate')}
        >
          ✨ Generate Resources
        </button>
        <button
          className={`nav-button ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          💬 Chat & Ask
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'upload' && <Upload onUploadSuccess={setSelectedMaterial} />}
        {activeTab === 'generate' && <Generate materialId={selectedMaterial} />}
        {activeTab === 'chat' && <Chat materialId={selectedMaterial} />}
      </main>
    </div>
  );
}

export default App;
