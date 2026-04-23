import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="home-page">
      <div className="home-grid-bg" />
      <div className="home-badge">Team Portal</div>
      <h1 className="home-title">Our <span>Team</span></h1>
      <p className="home-description">
        A dedicated space to showcase the talented individuals who make our team
        extraordinary. Explore profiles, projects, and passions that drive us forward.
      </p>
      <div className="home-manage-label">Manage Team</div>
      <div className="home-buttons">
        <button className="btn-primary" onClick={() => navigate('/add')}>Add Member</button>
        <button className="btn-secondary" onClick={() => navigate('/view')}>View Members</button>
      </div>
    </div>
  );
}

export default HomePage;
