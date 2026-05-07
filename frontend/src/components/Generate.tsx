import React, { useState } from 'react';
import './Generate.css';

interface GenerateProps {
  materialId: string | null;
}

function Generate({ materialId }: GenerateProps) {
  const [generationType, setGenerationType] = useState('flashcards');
  const [numItems, setNumItems] = useState(10);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const generateContent = async () => {
    if (!materialId) {
      alert('Please upload materials first');
      return;
    }

    setLoading(true);
    try {
      const endpoint = `http://localhost:8000/generate/${generationType}`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          material_id: materialId,
          generation_type: generationType,
          num_items: numItems,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        alert('Generation failed');
      }
    } catch (err) {
      alert('Error. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="generate-container">
      <h2>✨ Generate Study Resources</h2>
      <p>Create flashcards, quizzes, summaries, and practice exams</p>

      {!materialId && (
        <div className="warning-box">
          ⚠️ Upload course materials first to generate resources
        </div>
      )}

      <div className="generate-options">
        <div className="option-group">
          <label>Resource Type:</label>
          <select
            value={generationType}
            onChange={(e) => setGenerationType(e.target.value)}
            disabled={loading}
          >
            <option value="flashcards">🎯 Flashcards</option>
            <option value="quiz">📝 Quiz</option>
            <option value="summary">📋 Summary</option>
            <option value="practice-exam">📚 Practice Exam</option>
          </select>
        </div>

        <div className="option-group">
          <label>Number of Items:</label>
          <input
            type="number"
            min="1"
            max="50"
            value={numItems}
            onChange={(e) => setNumItems(parseInt(e.target.value))}
            disabled={loading}
          />
        </div>
      </div>

      <button
        onClick={generateContent}
        disabled={loading || !materialId}
        className="generate-button"
      >
        {loading ? 'Generating...' : 'Generate Resources'}
      </button>

      {result && (
        <div className="result-box">
          <h3>Result:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default Generate;
