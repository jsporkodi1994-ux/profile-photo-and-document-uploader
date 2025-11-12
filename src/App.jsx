import React, { useRef, useState } from "react";
import "./App.css";

const App = () => {
  // 🔹 Uncontrolled file input reference
  const fileInputRef = useRef(null);

  // 🔹 Controlled input for description
  const [fileDescription, setFileDescription] = useState("");

  // 🔹 Error handling state
  const [error, setError] = useState("");

  // 🔹 Success message
  const [success, setSuccess] = useState(false);

  // 🔹 Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // Access file from ref
    const file = fileInputRef.current.files[0];

    // Validation
    if (!file) {
      setError("Please select a file before submitting.");
      return;
    }

    // Simulate upload
    console.log("📤 Uploading File...");
    console.log("Description:", fileDescription);
    console.log("Selected File:", file);

    setSuccess(true);
    setFileDescription("");
    fileInputRef.current.value = ""; // Reset file input
  };

  return (
    <div className="app-container">
      <h1>📁 Profile Photo & Document Uploader</h1>

      <form onSubmit={handleSubmit} className="upload-form">
        {/* Controlled Description Input */}
        <div className="form-group">
          <label htmlFor="fileDescription">File Description</label>
          <input
            type="text"
            id="fileDescription"
            name="fileDescription"
            value={fileDescription}
            onChange={(e) => setFileDescription(e.target.value)}
            placeholder="e.g., Profile Photo, Resume, ID Proof"
          />
        </div>

        {/* Uncontrolled File Input */}
        <div className="form-group">
          <label htmlFor="fileUpload">Select File</label>
          <input type="file" id="fileUpload" ref={fileInputRef} />
        </div>

        {/* Error & Success Messages */}
        {error && <p className="error-msg">⚠️ {error}</p>}
        {success && (
          <p className="success-msg">✅ File uploaded successfully!</p>
        )}

        {/* Submit Button */}
        <button type="submit" className="upload-btn">
          Upload File
        </button>
      </form>
    </div>
  );
};

export default App;
