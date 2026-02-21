import React from 'react';

const OfferForm = ({ data, onChange, onSubmit }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value);
  };

  return (
    <div className="form-container">
      <h2>Candidate Details</h2>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="candidateName">Candidate Name</label>
          <input
            type="text"
            id="candidateName"
            name="candidateName"
            value={data.candidateName}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mobileNumber">Mobile Number</label>
          <input
            type="tel"
            id="mobileNumber"
            name="mobileNumber"
            value={data.mobileNumber}
            onChange={handleChange}
            placeholder="e.g. +91 98765 43210"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email ID</label>
          <input
            type="email"
            id="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            placeholder="e.g. john.doe@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="companyName">Client Company Name</label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={data.companyName}
            onChange={handleChange}
            placeholder="e.g. Tech Solutions Ltd."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Company Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={data.location}
            onChange={handleChange}
            placeholder="e.g. Chennai, Tamil Nadu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="designation">Designation</label>
          <input
            type="text"
            id="designation"
            name="designation"
            value={data.designation}
            onChange={handleChange}
            placeholder="e.g. Software Engineer"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="salary">Salary (CTC)</label>
          <input
            type="text"
            id="salary"
            name="salary"
            value={data.salary}
            onChange={handleChange}
            placeholder="e.g. 4,50,000 PA"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="joiningDate">Joining Date</label>
          <input
            type="date"
            id="joiningDate"
            name="joiningDate"
            value={data.joiningDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="authorizedSignatory">Authorized Signatory Name</label>
          <input
            type="text"
            id="authorizedSignatory"
            name="authorizedSignatory"
            value={data.authorizedSignatory}
            onChange={handleChange}
            placeholder="e.g. Jane Doe"
            required
          />
        </div>

        <button type="submit" className="generate-btn">
          Generate Offer Letter (PDF)
        </button>
      </form>
    </div>
  );
};

export default OfferForm;
