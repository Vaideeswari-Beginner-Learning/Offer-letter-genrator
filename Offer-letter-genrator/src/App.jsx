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
    designation: '',
    salary: '',
    joiningDate: '',
    authorizedSignatory: ''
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

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generatePDF(formData);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Offer Letter Generator</h1>
        <p>Forge India Connect</p>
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
            <OfferPreview data={formData} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
