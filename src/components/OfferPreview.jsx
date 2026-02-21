import React from 'react';
import { logoBase64 } from '../utils/logoData';

const OfferPreview = ({ data, refNumber }) => {
    const currentDate = new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="preview-container">
            {/* Watermark Overlay - Moved to top for background layering */}
            <div className="watermark">
                <img
                    src={logoBase64}
                    alt="Watermark"
                    onError={(e) => { e.target.style.display = 'none'; }}
                />
            </div>

            <div className="letter-header">
                {/* Placeholder for Logo - User to replace logic */}
                <div className="logo-placeholder">
                    <img
                        src={logoBase64}
                        alt="Company Logo"
                        style={{ maxWidth: '250px', display: 'block' }}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentNode.innerHTML = '<h2 style="color: #283593; margin: 0;">Forge India Connect</h2>';
                        }}
                    />
                </div>
                <div className="company-details">
                    <h2>Forge India Connect</h2>
                    <p>RK Towers, Opposite to HP Petrol Bunk, Rayakottai Rd.,</p>
                    <p>Wahab Nagar, Krishnagiri, Tamilnadu.</p>
                </div>
            </div>

            <div className="letter-body">
                <p className="date">Date: {currentDate}</p>
                <p className="ref-no">Ref: {refNumber || 'FIC/OFF/2026/001'}</p>

                <h3>Offer of Employment</h3>

                <p>Dear <strong>{data.candidateName || '[Candidate Name]'}</strong>,</p>

                <p>
                    We are pleased to inform you that you have been <strong>SELECTED</strong> for employment with
                    <strong> {data.companyName || '[Company Name]'}</strong>, located at <strong>{data.location || '[Location]'}</strong>.
                </p>

                <p>
                    You participated in the campus recruitment drive conducted at
                    <strong> {data.collegeName || 'National College, Trichy'}</strong>, facilitated by <strong>Forge India Connect</strong>.
                    Based on your performance in the selection process, you have been selected by our client company through Forge India Hiring.
                </p>

                <div className="terms">
                    <h4>Terms & Conditions:</h4>
                    <ul>
                        <li>The employment is subject to verification of your documents.</li>
                        <li>You will be on a probation period of 6 months.</li>
                        <li>This offer is valid for 7 days from the date of issue.</li>
                    </ul>
                </div>

                <div className="signature-section">
                    <div className="signature-block">
                        <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>For Forge India Connect</p>
                        <p>(Authorized Signatory)</p>
                        <p style={{ marginTop: '30px', fontWeight: 'bold' }}>V.Sandeep</p>
                    </div>
                    <div className="signature-block candidate-sign">
                        <p>Accepted By</p>
                        <p style={{ marginTop: '30px' }}>({data.candidateName || 'Candidate Name'})</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OfferPreview;
