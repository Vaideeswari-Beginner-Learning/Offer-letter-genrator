import React, { useState, useEffect } from 'react';
import OfferForm from './components/OfferForm';
import OfferPreview from './components/OfferPreview';
import { generatePDF } from './utils/pdfGenerator';
import './index.css';

function App() {
  const [formData, setFormData] = useState({
    candidateName: '',
    mobileNumber: '',
    email: '',
    companyName: '',
    location: '',
    collegeName: '',
    authorizedSignatory: ''
  });

  const [refCount, setRefCount] = useState(() => {
    const saved = localStorage.getItem('offerLetterRefCount');
    return saved ? parseInt(saved, 10) : 1;
  });

  // Load from LocalStorage
  useEffect(() => {
    const savedData = localStorage.getItem('offerLetterData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('offerLetterData', JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    localStorage.setItem('offerLetterRefCount', refCount.toString());
  }, [refCount]);

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const currentYear = new Date().getFullYear();
  const formattedRefNumber = `FIC/OFF/${currentYear}/${String(refCount).padStart(3, '0')}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await generatePDF({ ...formData, refNumber: formattedRefNumber });
    setRefCount(prev => prev + 1);
  };

  const handleSetCounter = () => {
    const input = window.prompt("Enter the next Reference Number:", refCount);
    if (input !== null) {
      const parsed = parseInt(input, 10);
      if (!isNaN(parsed) && parsed > 0) {
        setRefCount(parsed);
      } else {
        alert("Please enter a valid number greater than 0.");
      }
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div>
            <h1>Offer Letter Generator</h1>
            <p>Forge India Connect</p>
          </div>
          <button onClick={handleSetCounter} className="reset-btn" style={{ padding: '5px 10px', fontSize: '0.8rem', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Set Ref No.
          </button>
        </div>
      </header>

      <main className="main-content">
        <section className="form-section">
          <OfferForm
            data={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        </section>

        <section className="preview-section">
          <div className="preview-sticky">
            <h3>Live Preview</h3>
            <OfferPreview data={formData} refNumber={formattedRefNumber} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
