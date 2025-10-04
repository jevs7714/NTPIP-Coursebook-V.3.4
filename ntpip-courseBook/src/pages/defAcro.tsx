import React from 'react'
import { useNavigate } from 'react-router-dom'
import DashNav from '../navigation/dashNav'
import './defAcro.css'

const DefAcro = () => {
  const navigate = useNavigate()

  const handleBackToDashboard = () => {
    navigate('/dashboard')
  }

  return (
    <div className="defacro-page">
      <DashNav activePage="acronyms" />
      
      {/* Main Content */}
      <div className="defacro-main-content">
        <main className="defacro-content">
          {/* Professional Header Section */}
          <section className="page-header">
            <div className="header-content">
              <div className="header-text">
                <h1 className="page-title">Definition of Acronyms</h1>
                <p className="page-subtitle">
                  Comprehensive guide to educational terms, abbreviations, and acronyms used in the Department of Education
                </p>
              </div>
              <div className="header-actions">
                <button className="download-button">
                  <span className="download-icon">📥</span>
                  Download PDF
                </button>
                <button className="print-button">
                  <span className="print-icon">🖨️</span>
                  Print
                </button>
              </div>
            </div>
          </section>

          {/* PDF Viewer Section */}
          <section className="pdf-viewer-section">
            <div className="pdf-header">
              <h2 className="section-title">Definition of Acronyms Reference Guide</h2>
              <p className="pdf-description">
                This comprehensive guide contains all the essential acronyms, abbreviations, and definitions 
                used throughout the Department of Education and professional development programs.
              </p>
            </div>
            
            <div className="pdf-container">
              <iframe
                src="/src/assets/Definition of Acronyms.pdf#toolbar=1&navpanes=1&scrollbar=1"
                className="pdf-iframe"
                title="Definition of Acronyms"
                width="100%"
                height="800"
              />
            </div>
            
            <div className="pdf-actions">
              <button className="action-button primary">
                <span className="button-icon">📖</span>
                Open in New Tab
              </button>
              <button className="action-button secondary">
                <span className="button-icon">📱</span>
                Mobile View
              </button>
              <button className="action-button secondary">
                <span className="button-icon">🔍</span>
                Search Terms
              </button>
            </div>
          </section>

          {/* Quick Reference Section */}
          <section className="quick-reference-section">
            <h2 className="section-title">Quick Reference Categories</h2>
            <div className="reference-grid">
              <div className="reference-card">
                <div className="reference-icon">🏛️</div>
                <h3 className="reference-title">Government Agencies</h3>
                <p className="reference-description">
                  Common acronyms for government departments and agencies
                </p>
              </div>
              <div className="reference-card">
                <div className="reference-icon">🎓</div>
                <h3 className="reference-title">Educational Terms</h3>
                <p className="reference-description">
                  Academic and educational terminology abbreviations
                </p>
              </div>
              <div className="reference-card">
                <div className="reference-icon">👨‍🏫</div>
                <h3 className="reference-title">Professional Titles</h3>
                <p className="reference-description">
                  Professional designations and position titles
                </p>
              </div>
              <div className="reference-card">
                <div className="reference-icon">📋</div>
                <h3 className="reference-title">Program Names</h3>
                <p className="reference-description">
                  Educational programs and initiative abbreviations
                </p>
              </div>
            </div>
          </section>

          {/* Usage Tips Section */}
          <section className="usage-tips-section">
            <h2 className="section-title">How to Use This Guide</h2>
            <div className="tips-grid">
              <div className="tip-item">
                <div className="tip-number">1</div>
                <div className="tip-content">
                  <h3 className="tip-title">Search by Category</h3>
                  <p className="tip-description">
                    Use the category filters to quickly find specific types of acronyms
                  </p>
                </div>
              </div>
              <div className="tip-item">
                <div className="tip-number">2</div>
                <div className="tip-content">
                  <h3 className="tip-title">Use Ctrl+F</h3>
                  <p className="tip-description">
                    Press Ctrl+F (or Cmd+F on Mac) to search for specific terms within the PDF
                  </p>
                </div>
              </div>
              <div className="tip-item">
                <div className="tip-number">3</div>
                <div className="tip-content">
                  <h3 className="tip-title">Bookmark Important Terms</h3>
                  <p className="tip-description">
                    Save frequently used acronyms for quick access during your work
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Back to Dashboard Button */}
      <div className="back-to-dashboard-section">
        <button 
          type="button" 
          className="back-to-dashboard-button"
          onClick={handleBackToDashboard}
        >
          <span className="back-icon">←</span>
          <span>Back to Dashboard</span>
        </button>
      </div>
    </div>
  )
}

export default DefAcro
