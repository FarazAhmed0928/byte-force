import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function MemberDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/members/${id}`);
        setMember(res.data);
      } catch (err) {
        setError('Member not found or something went wrong.');
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  const parseHobbies = (str) => {
    if (!str) return [];
    return str.split(',').map((h) => h.trim()).filter((h) => h.length > 0);
  };

  if (loading) {
    return (
      <div className="details-page">
        <div className="details-loading">Loading member details<span className="loading-dots"></span></div>
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="details-page">
        <div className="details-error">
          <h3>Error</h3>
          <p>{error}</p>
          <button className="btn-primary" onClick={() => navigate('/view')}>Back to Team</button>
        </div>
      </div>
    );
  }

  const hobbies = parseHobbies(member.hobbies);

  return (
    <div className="details-page">
      <div className="page-inner">
        <button className="back-link" onClick={() => navigate('/view')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          Back to Team
        </button>
        <div className="details-hero">
          <div className="details-image-wrapper">
            <img className="details-image" src={`http://localhost:5001/uploads/${member.image}`} alt={member.name} />
          </div>
          <div className="details-info">
            <h1 className="details-name">{member.name}</h1>
            <div className="details-degree-year">{member.degree} — {member.year}</div>
            <div className="details-roll">Roll Number: {member.roll}</div>
            <div className="details-section">
              <div className="details-section-label">Project</div>
              <div className="details-section-value">{member.aboutProject}</div>
            </div>
            <div className="details-section">
              <div className="details-section-label">Certificate</div>
              <div className="details-section-value">{member.certificate}</div>
            </div>
            <div className="details-section">
              <div className="details-section-label">Internship</div>
              <div className="details-section-value">{member.internship}</div>
            </div>
            <div className="details-section">
              <div className="details-section-label">About Your Aim</div>
              <div className="details-section-value">{member.aboutAim}</div>
            </div>
            {hobbies.length > 0 && (
              <div className="details-section">
                <div className="details-section-label">Hobbies</div>
                <div className="details-hobbies">
                  {hobbies.map((hobby, idx) => (<span className="hobby-tag" key={idx}>{hobby}</span>))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberDetailsPage;
