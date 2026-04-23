import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddMemberPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', roll: '', year: '', degree: '', aboutProject: '',
    hobbies: '', certificate: '', internship: '', aboutAim: '', image: null
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(''); setSuccess('');
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
    setError(''); setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    const { name, roll, year, degree, aboutProject, hobbies, certificate, internship, aboutAim, image } = formData;
    if (!name || !roll || !year || !degree || !aboutProject || !hobbies || !certificate || !internship || !aboutAim || !image) {
      setError('All fields are required. Please fill in every field and select an image.');
      return;
    }
    setSubmitting(true);
    const data = new FormData();
    data.append('name', name);
    data.append('roll', roll);
    data.append('year', year);
    data.append('degree', degree);
    data.append('aboutProject', aboutProject);
    data.append('hobbies', hobbies);
    data.append('certificate', certificate);
    data.append('internship', internship);
    data.append('aboutAim', aboutAim);
    data.append('image', image);
    try {
      await axios.post('http://localhost:5001/members', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess('Member added successfully! Redirecting...');
      setTimeout(() => navigate('/view'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-page page-container">
      <div className="page-inner">
        <button className="back-link" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          Back to Home
        </button>
        <div className="add-header animate-fade-up">
          <h1>Add New Member</h1>
          <p>Fill in all the details below to add a team member.</p>
        </div>
        <div className="add-form-wrapper animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <form className="add-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Full name" value={formData.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="roll">Roll Number</label>
                <input type="text" id="roll" name="roll" placeholder="e.g. 22CS101" value={formData.roll} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="year">Year</label>
                <input type="text" id="year" name="year" placeholder="e.g. 2024" value={formData.year} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="degree">Degree</label>
                <input type="text" id="degree" name="degree" placeholder="e.g. B.Tech" value={formData.degree} onChange={handleChange} />
              </div>
              <div className="form-group full-width">
                <label htmlFor="aboutProject">About Project</label>
                <textarea id="aboutProject" name="aboutProject" placeholder="Describe the project they worked on..." value={formData.aboutProject} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="hobbies">Hobbies (comma separated)</label>
                <input type="text" id="hobbies" name="hobbies" placeholder="e.g. Coding, Chess, Music" value={formData.hobbies} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="certificate">Certificate</label>
                <input type="text" id="certificate" name="certificate" placeholder="e.g. AWS Certified" value={formData.certificate} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="internship">Internship</label>
                <input type="text" id="internship" name="internship" placeholder="e.g. Google SDE Intern" value={formData.internship} onChange={handleChange} />
              </div>
              <div className="form-group full-width">
                <label htmlFor="aboutAim">About Your Aim</label>
                <textarea id="aboutAim" name="aboutAim" placeholder="Describe their goals and aspirations..." value={formData.aboutAim} onChange={handleChange} />
              </div>
              <div className="form-group full-width">
                <label>Profile Image</label>
                <input type="file" accept="image/*" onChange={handleFileChange} />
              </div>
            </div>
            {error && <div className="form-error">{error}</div>}
            {success && <div className="form-success">{success}</div>}
            <div className="form-submit-row">
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddMemberPage;
