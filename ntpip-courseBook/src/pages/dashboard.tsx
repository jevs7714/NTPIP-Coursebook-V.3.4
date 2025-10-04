import { useNavigate } from 'react-router-dom'
import DashNav from '../navigation/dashNav'
import './dashboard.css'

const Dashboard = () => {
  const navigate = useNavigate()

  const handleBackToHome = () => {
    navigate('/')
  }

  return (
    <div className="dashboard-page">
      <DashNav />
      
      {/* Main Content */}
      <div className="dashboard-main-content">
        {/* Enhanced Main Dashboard Content */}
        <main className="dashboard-content">
          {/* Welcome Section with Stats */}
          <section className="welcome-section">
            <div className="welcome-content">
              <div className="welcome-text">
                <h2 className="welcome-title">Welcome back, User! 👋</h2>
                <p className="welcome-subtitle">Continue your professional development journey. You're making great progress!</p>
              </div>
              <div className="welcome-stats">
                <div className="stat-item">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Days Active</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">85%</span>
                  <span className="stat-label">This Week</span>
                </div>
              </div>
            </div>
          </section>

          {/* Enhanced Dashboard Cards */}
          <section className="dashboard-cards">
            <div className="cards-header">
              <h3 className="section-title">Learning Overview</h3>
              <p className="section-subtitle">Your current learning status and achievements</p>
            </div>
            <div className="card-grid">
              <div className="dashboard-card primary">
                <div className="card-header">
                  <div className="card-icon">📚</div>
                  <div className="card-badge">Active</div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">Active Courses</h3>
                  <p className="card-value">3</p>
                  <p className="card-description">Courses currently in progress</p>
                  <div className="card-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '60%'}}></div>
                    </div>
                    <span className="progress-text">60% average completion</span>
                  </div>
                </div>
              </div>
              
              <div className="dashboard-card success">
                <div className="card-header">
                  <div className="card-icon">📊</div>
                  <div className="card-badge">Good</div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">Completion Rate</h3>
                  <p className="card-value">75%</p>
                  <p className="card-description">Overall learning progress</p>
                  <div className="card-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '75%'}}></div>
                    </div>
                    <span className="progress-text">15% increase this month</span>
                  </div>
                </div>
              </div>
              
              <div className="dashboard-card achievement">
                <div className="card-header">
                  <div className="card-icon">🏆</div>
                  <div className="card-badge">Earned</div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">Certificates</h3>
                  <p className="card-value">2</p>
                  <p className="card-description">Successfully completed courses</p>
                  <div className="card-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '100%'}}></div>
                    </div>
                    <span className="progress-text">2 of 2 available earned</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Enhanced Recent Activity */}
          <section className="recent-activity">
            <div className="section-header">
              <h3 className="section-title">Recent Activity</h3>
              <button className="view-all-button">View All</button>
            </div>
            <div className="activity-grid">
              <div className="activity-item completed">
                <div className="activity-icon">✅</div>
                <div className="activity-content">
                  <h4 className="activity-title">Module Completed</h4>
                  <p className="activity-text">Professional Ethics & Standards</p>
                  <div className="activity-meta">
                    <span className="activity-time">2 hours ago</span>
                    <span className="activity-score">Score: 95%</span>
                  </div>
                </div>
                <div className="activity-status">Completed</div>
              </div>
              
              <div className="activity-item submitted">
                <div className="activity-icon">📝</div>
                <div className="activity-content">
                  <h4 className="activity-title">Assignment Submitted</h4>
                  <p className="activity-text">Leadership Reflection Paper</p>
                  <div className="activity-meta">
                    <span className="activity-time">1 day ago</span>
                    <span className="activity-score">Status: Under Review</span>
                  </div>
                </div>
                <div className="activity-status">Submitted</div>
              </div>
              
              <div className="activity-item started">
                <div className="activity-icon">🎯</div>
                <div className="activity-content">
                  <h4 className="activity-title">Course Started</h4>
                  <p className="activity-text">Advanced Communication Skills</p>
                  <div className="activity-meta">
                    <span className="activity-time">3 days ago</span>
                    <span className="activity-score">Progress: 15%</span>
                  </div>
                </div>
                <div className="activity-status">In Progress</div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Enhanced Back to Home Button */}
      <div className="back-to-home-section">
        <button 
          type="button" 
          className="back-to-home-button"
          onClick={handleBackToHome}
        >
          <span className="back-icon">←</span>
          <span>Back to Home</span>
        </button>
      </div>
    </div>
  )
}

export default Dashboard
