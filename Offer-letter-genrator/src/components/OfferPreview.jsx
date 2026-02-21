import React from 'react';

const OfferPreview = ({ data }) => {
    const currentDate = new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="preview-container">
            <div className="letter-header">
                {/* Placeholder for Logo - User to replace logic */}
                <div className="logo-placeholder">
                    <img src="/logo.png" alt="Company Logo" style={{ maxWidth: '150px', display: 'block' }} onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerText = 'Logo Placeholder' }} />
                </div>
                <div className="company-details">
                    <h2>Forge India Connect</h2>
                    <p>123 Business Park, Trichy, Tamil Nadu</p>
                </div>
            </div>

            <div className="letter-body">
                <p className="date">Date: {currentDate}</p>
                <p className="ref-no">Ref: FIC/OFF/2026/001</p>

                <h3>Offer of Employment</h3>

                <p>Dear <strong>{data.candidateName || '[Candidate Name]'}</strong>,</p>

                <p>
                    We are pleased to inform you that you have been <strong>SELECTED</strong> for employment with
                    <strong> {data.companyName || '[Company Name]'}</strong>, located at <strong>{data.location || '[Location]'}</strong>.
                </p>

                <p>
                    You participated in the campus recruitment drive conducted at
                    <strong> National College, Trichy</strong>, facilitated by <strong>Forge India Connect</strong>.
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
                        <p>Authorized Signatory</p>
                        <p><strong>{data.authorizedSignatory || 'Forge India Connect'}</strong></p>
                    </div>
                    <div className="signature-block candidate-sign">
                        <p>Accepted By</p>
                        <p>{data.candidateName || '[Candidate Name]'}</p>
                    </div>
                </div>

                {/* Watermark Overlay */}
                <div className="watermark">Forge India</div>
            </div>
        </div>
    );
};

export default OfferPreview;
