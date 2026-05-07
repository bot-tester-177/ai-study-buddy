import React, { useState } from 'react';
import './Chat.css';

interface ChatProps {
  materialId: string | null;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function Chat({ materialId }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('normal');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || !materialId) {
      if (!materialId) alert('Please upload materials first');
      return;
    }

    const userMessage: Message = { role: 'user', content: input };
    setMessages([...messages, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const endpoint =
        mode === 'normal'
          ? 'http://localhost:8000/chat/ask'
          : mode === 'explain_simple'
          ? 'http://localhost:8000/chat/explain-simple'
          : 'http://localhost:8000/chat/harder-problems';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          material_id: materialId,
          question: input,
          mode: mode,
          conversation_history: messages,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.message || 'Response generated',
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <h2>💬 Chat & Ask Questions</h2>
      <p>Ask questions about your course materials</p>

      {!materialId && (
        <div className="warning-box">
          ⚠️ Upload course materials first to chat
        </div>
      )}

      <div className="mode-selector">
        <label>Chat Mode:</label>
        <div className="mode-buttons">
          <button
            className={`mode-btn ${mode === 'normal' ? 'active' : ''}`}
            onClick={() => setMode('normal')}
          >
            💭 Normal
          </button>
          <button
            className={`mode-btn ${mode === 'explain_simple' ? 'active' : ''}`}
            onClick={() => setMode('explain_simple')}
          >
            🆘 Explain Simply
          </button>
          <button
            className={`mode-btn ${mode === 'harder' ? 'active' : ''}`}
            onClick={() => setMode('harder')}
          >
            💪 Harder Problems
          </button>
        </div>
      </div>

      <div className="chat-history">
        {messages.length === 0 && (
          <div className="empty-state">
            <p>No messages yet. Start by asking a question!</p>
          </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            <div className="message-content">{msg.content}</div>
          </div>
        ))}
      </div>

      <div className="chat-input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Ask a question about your course materials..."
          disabled={loading || !materialId}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim() || !materialId}
          className="send-button"
        >
          {loading ? '...' : '📤 Send'}
        </button>
      </div>
    </div>
  );
}

export default Chat;
