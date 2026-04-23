import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function ViewMembersPage() {
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get('http://localhost:5001/members');
        setMembers(res.data);
      } catch (err) {
        console.error('Error fetching members:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  return (
    <div className="view-page page-container">
      <div className="view-header animate-fade-up">
        <h1>MEET OUR <span>AMAZING TEAM</span></h1>
        <p>Discover the talented people behind our projects</p>
      </div>
      <div className="members-grid">
        {loading && (
          <div className="loading-state">Loading team members<span className="loading-dots"></span></div>
        )}
        {!loading && members.length === 0 && (
          <div className="empty-state">
            <h3>No Team Members Yet</h3>
            <p>Start building your team by adding the first member.</p>
            <button className="btn-primary" onClick={() => navigate('/add')}>Add Member</button>
          </div>
        )}
        {!loading && members.map((member, index) => (
          <div className="member-card" key={member._id} style={{ animationDelay: `${index * 0.08}s` }}>
            <img className="member-card-img" src={`http://localhost:5001/uploads/${member.image}`} alt={member.name} />
            <div className="member-card-body">
              <div className="member-card-name">{member.name}</div>
              <div className="member-card-roll">Roll Number: {member.roll}</div>
              <button className="member-card-btn" onClick={() => navigate(`/members/${member._id}`)}>VIEW DETAILS</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewMembersPage;
