import React, { useState } from 'react';
import './Upload.css';

interface UploadProps {
  onUploadSuccess: (materialId: string) => void;
}

function Upload({ onUploadSuccess }: UploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      setError('Please select at least one file');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));

    try {
      const response = await fetch('http://localhost:8000/upload/documents', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setFiles([]);
        onUploadSuccess(data.files[0]?.filename || 'material_1');
      } else {
        setError('Upload failed. Please try again.');
      }
    } catch (err) {
      setError('Error uploading files. Make sure the backend is running.');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <h2>Upload Course Materials</h2>
      <p>Upload PDFs, slides, or course materials to get started</p>

      <div className="upload-area">
        <input
          type="file"
          multiple
          accept=".pdf,.txt,.docx"
          onChange={handleFileChange}
          disabled={uploading}
        />
        <p>Click to select files or drag and drop</p>
        <p className="file-types">Supported: PDF, TXT, DOCX (Max 50MB)</p>
      </div>

      {files.length > 0 && (
        <div className="file-list">
          <h3>Selected Files:</h3>
          <ul>
            {files.map((file, index) => (
              <li key={index}>
                📄 {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      <button
        onClick={handleUpload}
        disabled={uploading || files.length === 0}
        className="upload-button"
      >
        {uploading ? 'Uploading...' : 'Upload Files'}
      </button>
    </div>
  );
}

export default Upload;
