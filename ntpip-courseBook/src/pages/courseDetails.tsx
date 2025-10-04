import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import depedLogo from '../assets/Logo-DepEd-1 2.png'
import coursePdf from '../assets/course 1 The DepEd Non-Teaching Personnel.pdf'
import depedCitizensCharterPdf from '../assets/DepEd-Citizens-Charter-2025.pdf'
import './courseDetails.css'
import course1Cover from '../assets/Course1.png'
import regionalDirectorImg from '../assets/RegionalDirector.png'
import divisionOfficeImg from '../assets/DivSuper.png'
import orgaShsImg from '../assets/orgaSHS.png'

interface CourseDetailsProps {
  // Props can be added here if needed
}

const CourseDetails: React.FC<CourseDetailsProps> = () => {
  const navigate = useNavigate()
  const { courseId } = useParams()
  const [activeTab, setActiveTab] = useState<'overview' | 'modules' | 'progress' | 'resources'>('overview')
  const [resourceProgress, setResourceProgress] = useState<number | null>(null)
  const [showHints, setShowHints] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: string }>({})
  const [quizProgress, setQuizProgress] = useState(0)
  const [showCongratulations, setShowCongratulations] = useState(false)
  const [quizScore, setQuizScore] = useState<number | null>(null)
  const [showQuizResults, setShowQuizResults] = useState(false)
  const [quizAttempts, setQuizAttempts] = useState<number>(0)
  const [quizDisabled, setQuizDisabled] = useState<boolean>(false)
  const [showAttemptsExceeded, setShowAttemptsExceeded] = useState<boolean>(false)
  const [certificateUnlocked, setCertificateUnlocked] = useState<boolean>(false)
  
  // Course 2 quiz helpers
  const handleSubmitQuizCourse2 = () => {
    const answeredCount = Object.keys(quizAnswers).length
    if (answeredCount === 15) {
      // Calculate score
      let correctCount = 0
      Object.keys(correctAnswersC2).forEach(questionId => {
        if (quizAnswers[questionId] === correctAnswersC2[questionId as keyof typeof correctAnswersC2]) {
          correctCount++
        }
      })
      
      const score = (correctCount / 15) * 100
      const nextAttempts = quizAttempts + 1
      setQuizAttempts(nextAttempts)
      setQuizScore(score)
      setShowQuizResults(true)

      if (nextAttempts === 3) {
        setShowAttemptsExceeded(true)
      }

      // Unlock certificate when passing score is achieved
      if (score >= 80) {
        setCertificateUnlocked(true)
      }

      // Clear selections and reset progress after submit
      setQuizAnswers({})
      setQuizProgress(0)
    } else {
      alert(`Please answer all questions before submitting. You have answered ${answeredCount} out of 15 questions.`)
    }
  }

  const handleReviewAnswersCourse2 = () => {
    const answeredCount = Object.keys(quizAnswers).length
    alert(`You have answered ${answeredCount} out of 15 questions. Please complete all questions before submitting.`)
  }
  
  // Course 3 quiz helpers
  const handleSubmitQuizCourse3 = () => {
    const answeredCount = Object.keys(quizAnswers).length
    if (answeredCount === 15) {
      // Calculate score
      let correctCount = 0
      Object.keys(correctAnswersC3).forEach(questionId => {
        if (quizAnswers[questionId] === correctAnswersC3[questionId as keyof typeof correctAnswersC3]) {
          correctCount++
        }
      })
      
      const score = (correctCount / 15) * 100
      const nextAttempts = quizAttempts + 1
      setQuizAttempts(nextAttempts)
      setQuizScore(score)
      setShowQuizResults(true)

      if (nextAttempts === 3) {
        setShowAttemptsExceeded(true)
      }

      // Unlock certificate when passing score is achieved
      if (score >= 80) {
        setCertificateUnlocked(true)
      }

      // Clear selections and reset progress after submit
      setQuizAnswers({})
      setQuizProgress(0)
    } else {
      alert(`Please answer all questions before submitting. You have answered ${answeredCount} out of 15 questions.`)
    }
  }

  const handleReviewAnswersCourse3 = () => {
    const answeredCount = Object.keys(quizAnswers).length
    alert(`You have answered ${answeredCount} out of 15 questions. Please complete all questions before submitting.`)
  }

  const handleBackToCourses = () => {
    navigate('/courses')
  }

  const handleBackToDashboard = () => {
    navigate('/dashboard')
  }

  const handleQuizAnswer = (questionId: string, answer: string) => {
    const newAnswers = { ...quizAnswers, [questionId]: answer }
    setQuizAnswers(newAnswers)
    
    const answeredCount = Object.keys(newAnswers).length
    const totalQuestions = courseId === '2' ? 15 : 10
    const progressPercentage = (answeredCount / totalQuestions) * 100
    setQuizProgress(progressPercentage)
  }

  // Correct answers for Course 1 quiz
  const correctAnswers = {
    q1: 'a',
    q2: 'b', 
    q3: 'c',
    q4: 'a',
    q5: 'c',
    q6: 'b',
    q7: 'c',
    q8: 'a',
    q9: 'a',
    q10: 'c'
  }
// Correct answers for Course 2 quiz
  const correctAnswersC2 = {
    q1: 'a',
    q2: 'b', 
    q3: 'c',
    q4: 'a',
    q5: 'c',
    q6: 'b',
    q7: 'c',
    q8: 'a',
    q9: 'a',
    q10: 'c',
    q11: 'b',
    q12: 'a',
    q13: 'd',
    q14: 'b',
    q15: 'c'
  }
  
  // Correct answers for Course 3 quiz
  const correctAnswersC3 = {
    q1: 'a',
    q2: 'd',
    q3: 'b',
    q4: 'd',
    q5: 'b',
    q6: 'b',
    q7: 'b',
    q8: 'b',
    q9: 'b',
    q10: 'c',
    q11: 'b',
    q12: 'c',
    q13: 'c',
    q14: 'b',
    q15: 'b'
  }

  const handleSubmitQuiz = () => {
    const answeredCount = Object.keys(quizAnswers).length
    if (answeredCount === 10) {
      // Calculate score
      let correctCount = 0
      Object.keys(correctAnswers).forEach(questionId => {
        if (quizAnswers[questionId] === correctAnswers[questionId as keyof typeof correctAnswers]) {
          correctCount++
        }
      })
      
      const score = (correctCount / 10) * 100
      const nextAttempts = quizAttempts + 1
      setQuizAttempts(nextAttempts)
      setQuizScore(score)
      setShowQuizResults(true)

      if (nextAttempts === 3) {
        setShowAttemptsExceeded(true)
      }

      // Unlock certificate when passing score is achieved
      if (score >= 80) {
        setCertificateUnlocked(true)
      }

      // Clear selections and reset progress after submit
      setQuizAnswers({})
      setQuizProgress(0)
    } else {
      alert(`Please answer all questions before submitting. You have answered ${answeredCount} out of 10 questions.`)
    }
  }

  const handleAttemptsExceededConfirm = () => {
    // Disable Quiz tab
    setQuizDisabled(true)
    // Reset resources inputs to make progress go back to zero
    try {
      const container = document.querySelector('.resources-content') || document.querySelector('.tab-content.resources-content')
      if (container) {
        const inputs = container.querySelectorAll('textarea.table-input, textarea.question-input')
        inputs.forEach((el) => {
          const textarea = el as HTMLTextAreaElement
          textarea.value = ''
          const evt = new Event('input', { bubbles: true })
          textarea.dispatchEvent(evt)
        })
      }
    } catch {}
    // Move user to Resources tab
    setActiveTab('resources')
    // Reset attempts counter
    setQuizAttempts(0)
    setShowAttemptsExceeded(false)
  }

  const handleReviewAnswers = () => {
    const answeredCount = Object.keys(quizAnswers).length
    alert(`You have answered ${answeredCount} out of 10 questions. Please complete all questions before submitting.`)
  }

  const handleProceedToQuiz = () => {
    setShowCongratulations(false)
    setActiveTab('modules')
  }

  // Removed close handler; results modal no longer has a close button

  // Course data based on course ID
  const getCourseData = (id: string) => {
    const courseDataMap: { [key: string]: any } = {
      '1': {
        pdf: coursePdf,
        title: 'The DepEd Non-Teaching Personnel',
        subtitle: 'Understanding roles, responsibilities, and organizational structure',
        category: 'Professional Development',
        duration: '8 weeks',
        difficulty: 'Intermediate',
        instructor: 'Dr. Maria Santos',
        lastUpdated: 'January 2025',
        rating: 4.8,
        enrolledStudents: 245,
        completionRate: 100,
        description: 'Master professional conduct, ethical principles, and educational standards through comprehensive learning modules designed for educators and administrators.',
        objectives: [
          'Understand professional ethics in education',
          'Learn educational standards and compliance',
          'Develop ethical decision-making skills',
          'Master professional conduct guidelines',
          'Apply ethical principles in practice'
        ],
        modules: [
          {
            id: 1,
            title: 'Ethics Fundamentals',
            duration: '2 hours',
            topics: ['Ethical Principles', 'Professional Standards', 'Code of Conduct'],
            status: 'completed'
          },
          {
            id: 2,
            title: 'Educational Standards',
            duration: '3 hours',
            topics: ['Quality Standards', 'Compliance Requirements', 'Best Practices'],
            status: 'completed'
          },
          {
            id: 3,
            title: 'Decision Making',
            duration: '2.5 hours',
            topics: ['Ethical Dilemmas', 'Decision Frameworks', 'Case Studies'],
            status: 'completed'
          },
          {
            id: 4,
            title: 'Professional Practice',
            duration: '4 hours',
            topics: ['Implementation', 'Monitoring', 'Continuous Improvement'],
            status: 'completed'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Ethics Handbook', size: '2.4 MB' },
          { type: 'Video', name: 'Ethics in Education', size: '15 min' },
          { type: 'Template', name: 'Ethics Assessment Forms', size: '1.8 MB' },
          { type: 'Guide', name: 'Professional Standards Guide', size: '3.2 MB' }
        ]
      },
      '2': {
        pdf: depedCitizensCharterPdf,
        title: 'DepEd Citizens Charter 2025',
        subtitle: 'Understanding DepEd services, processes, and timelines',
        category: 'Public Service',
        duration: '10 weeks',
        difficulty: 'Advanced',
        instructor: 'Prof. Juan Dela Cruz',
        lastUpdated: 'February 2025',
        rating: 4.9,
        enrolledStudents: 189,
        completionRate: 75,
        description: 'Develop essential leadership skills and strategic thinking for educational leadership roles and management positions.',
        objectives: [
          'Understand educational leadership principles',
          'Develop strategic thinking skills',
          'Enhance team management abilities',
          'Master change management techniques',
          'Build organizational capacity'
        ],
        modules: [
          {
            id: 1,
            title: 'Leadership Foundations',
            duration: '3 hours',
            topics: ['Leadership Theories', 'Leadership Styles', 'Core Competencies'],
            status: 'completed'
          },
          {
            id: 2,
            title: 'Strategic Planning',
            duration: '4 hours',
            topics: ['Strategic Thinking', 'Planning Process', 'Goal Setting'],
            status: 'in-progress'
          },
          {
            id: 3,
            title: 'Team Management',
            duration: '2.5 hours',
            topics: ['Team Building', 'Motivation', 'Performance Management'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Change Management',
            duration: '3 hours',
            topics: ['Change Process', 'Resistance Management', 'Implementation'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Leadership Manual', size: '2.8 MB' },
          { type: 'Video', name: 'Leadership Masterclass', size: '20 min' },
          { type: 'Template', name: 'Strategic Plan Template', size: '1.2 MB' },
          { type: 'Guide', name: 'Change Management Guide', size: '3.5 MB' }
        ]
      },
      '3': {
        pdf: coursePdf,
        title: 'Administrative Procedures and Office Protocols',
        subtitle: 'Understanding DepEd administrative processes and disciplinary rules',
        category: 'Administration',
        duration: '12 weeks',
        difficulty: 'Beginner',
        instructor: 'Engr. Carlos Mendoza',
        lastUpdated: 'March 2025',
        rating: 4.6,
        enrolledStudents: 156,
        completionRate: 0,
        description: 'Explore cutting-edge digital tools and technologies to enhance learning experiences and engagement in educational settings.',
        objectives: [
          'Understand digital learning fundamentals',
          'Explore educational technology tools',
          'Learn digital content creation',
          'Master online learning platforms',
          'Implement blended learning strategies'
        ],
        modules: [
          {
            id: 1,
            title: 'Digital Learning Basics',
            duration: '2 hours',
            topics: ['Digital Learning', 'Technology Integration', 'Benefits'],
            status: 'not-started'
          },
          {
            id: 2,
            title: 'Educational Tools',
            duration: '3 hours',
            topics: ['Learning Management Systems', 'Interactive Tools', 'Assessment Platforms'],
            status: 'not-started'
          },
          {
            id: 3,
            title: 'Content Creation',
            duration: '2.5 hours',
            topics: ['Digital Content', 'Multimedia', 'Interactive Elements'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Implementation',
            duration: '4 hours',
            topics: ['Strategy Development', 'Rollout Planning', 'Evaluation'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Digital Learning Guide', size: '2.1 MB' },
          { type: 'Video', name: 'Technology Overview', size: '18 min' },
          { type: 'Template', name: 'Digital Lesson Plans', size: '1.5 MB' },
          { type: 'Guide', name: 'Implementation Handbook', size: '2.8 MB' }
        ]
      },
      '4': {
        pdf: coursePdf,
        title: 'Student Assessment & Evaluation',
        subtitle: 'Learn effective assessment strategies and evaluation methods',
        category: 'Assessment',
        duration: '8 weeks',
        difficulty: 'Intermediate',
        instructor: 'Prof. Roberto Santos',
        lastUpdated: 'April 2025',
        rating: 4.7,
        enrolledStudents: 203,
        completionRate: 0,
        description: 'Learn effective assessment strategies and evaluation methods for comprehensive student learning outcomes and educational improvement.',
        objectives: [
          'Understand assessment principles',
          'Learn evaluation methodologies',
          'Develop assessment tools',
          'Master data analysis techniques',
          'Implement improvement strategies'
        ],
        modules: [
          {
            id: 1,
            title: 'Assessment Fundamentals',
            duration: '2 hours',
            topics: ['Assessment Types', 'Principles', 'Best Practices'],
            status: 'not-started'
          },
          {
            id: 2,
            title: 'Evaluation Methods',
            duration: '3 hours',
            topics: ['Quantitative Methods', 'Qualitative Approaches', 'Mixed Methods'],
            status: 'not-started'
          },
          {
            id: 3,
            title: 'Tool Development',
            duration: '2.5 hours',
            topics: ['Assessment Tools', 'Rubrics', 'Questionnaires'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Data Analysis',
            duration: '4 hours',
            topics: ['Statistical Analysis', 'Interpretation', 'Reporting'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Assessment Handbook', size: '2.3 MB' },
          { type: 'Video', name: 'Evaluation Methods', size: '22 min' },
          { type: 'Template', name: 'Assessment Tools', size: '1.9 MB' },
          { type: 'Guide', name: 'Data Analysis Guide', size: '3.1 MB' }
        ]
      }
    }
    
    return courseDataMap[id] || courseDataMap['1']
  }

  const courseData = getCourseData(courseId || '1')
  const modulesLocked = (courseId === '1' || courseId === '2' || courseId === '3') && (resourceProgress ?? 0) < 100
  const effectiveProgress = resourceProgress !== null ? resourceProgress : (getCourseData(courseId || '1').completionRate || 0)

  const handlePrintCertificate = () => {
    const cert = document.getElementById('certificate-area')
    if (!cert) return
    const iframe = document.createElement('iframe')
    iframe.style.position = 'fixed'
    iframe.style.right = '0'
    iframe.style.bottom = '0'
    iframe.style.width = '0'
    iframe.style.height = '0'
    iframe.style.border = '0'
    document.body.appendChild(iframe)

    const styles = `
      @page { size: A4; margin: 20mm; }
      body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .certificate-card { box-shadow: none; background: #fff; border: none; padding: 0; }
      .certificate-seal { opacity: 0.08 !important; }
      .certificate-frame { border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px; }
      .certificate-ribbon { position: static; margin: 0 auto 12px auto; }
    `

    const doc = iframe.contentWindow?.document
    if (!doc) return
    doc.open()
    doc.write(`<!doctype html><html><head><meta charset="utf-8" /><title>Certificate</title><style>${styles}</style></head><body>${cert.outerHTML}</body></html>`)
    doc.close()

    const onLoad = () => {
      try { iframe.contentWindow?.focus(); iframe.contentWindow?.print() } finally {
        setTimeout(() => { document.body.removeChild(iframe) }, 300)
      }
    }

    // Ensure resources are loaded before printing
    if (iframe.contentWindow?.document.readyState === 'complete') {
      onLoad()
    } else {
      iframe.onload = onLoad
    }
  }

  // Compute progress for Resources tab based on filled inputs (applies to any course)
  useEffect(() => {
    if (activeTab !== 'resources') {
      return
    }

    const computeProgress = () => {
      const container = document.querySelector('.resources-content') || document.querySelector('.tab-content.resources-content')
      if (!container) {
        setResourceProgress(0)
        return
      }
      
      // For Course 3, only count Activity 1-3 question inputs
      let inputs: NodeListOf<Element>
      if (courseId === '3') {
        // Only select question-input fields within Activity sections (Activities 1-3)
        const activitySections = container.querySelectorAll('.required-task-section')
        const allInputs: Element[] = []
        activitySections.forEach((section) => {
          const sectionInputs = section.querySelectorAll('textarea.question-input')
          sectionInputs.forEach((input) => allInputs.push(input))
        })
        inputs = {
          length: allInputs.length,
          forEach: (callback: (el: Element, index: number) => void) => allInputs.forEach(callback),
          [Symbol.iterator]: function* () { yield* allInputs }
        } as any
      } else {
        // For other courses, count all table-input and question-input fields
        inputs = container.querySelectorAll('textarea.table-input, textarea.question-input')
      }
      
      const total = inputs.length
      if (total === 0) {
        setResourceProgress(0)
        return
      }
      let filled = 0
      inputs.forEach((el) => {
        const val = (el as HTMLTextAreaElement).value
        if (val && val.trim().length > 0) filled += 1
      })
      const pct = Math.round((filled / total) * 100)
      setResourceProgress(pct)

      // Enforce sequential input: disable fields after the first empty
      // This ensures users complete inputs in order
      let encounteredEmpty = false
      inputs.forEach((el) => {
        const textarea = el as HTMLTextAreaElement
        const hasValue = !!(textarea.value && textarea.value.trim().length > 0)
        if (encounteredEmpty) {
          textarea.readOnly = true
          textarea.dataset.blocked = 'true'
          textarea.classList.add('disabled-input')
          textarea.classList.remove('blocked-error')
        } else {
          textarea.readOnly = false
          textarea.dataset.blocked = 'false'
          textarea.classList.remove('disabled-input')
          textarea.classList.remove('blocked-error')
        }
        if (!hasValue) {
          encounteredEmpty = true
        }
      })
    }

    // Initial compute
    computeProgress()

    // Listen to input events to update progress live
    const container = document.querySelector('.resources-content') || document.querySelector('.tab-content.resources-content')
    let inputs: NodeListOf<Element> | Element[] | null = null
    
    if (container) {
      if (courseId === '3') {
        // For Course 3, only listen to Activity 1-3 inputs
        const activitySections = container.querySelectorAll('.required-task-section')
        const allInputs: Element[] = []
        activitySections.forEach((section) => {
          const sectionInputs = section.querySelectorAll('textarea.question-input')
          sectionInputs.forEach((input) => allInputs.push(input))
        })
        inputs = allInputs
      } else {
        inputs = Array.from(container.querySelectorAll('textarea.table-input, textarea.question-input'))
      }
    }
    
    const inputHandlers: Array<{ el: Element; type: string; fn: (e: Event) => void }> = []
    if (inputs) {
      inputs.forEach((el) => {
        const handler = () => computeProgress()
        el.addEventListener('input', handler)
        inputHandlers.push({ el, type: 'input', fn: handler })

        // Show hints and red border when clicking a blocked field
        const clickHandler = () => {
          const textarea = el as HTMLTextAreaElement
          if (textarea.readOnly && textarea.dataset.blocked === 'true') {
            setShowHints(true)
            textarea.classList.add('blocked-error')
            // brief feedback focus then blur to avoid typing
            textarea.blur()
          }
        }
        el.addEventListener('mousedown', clickHandler)
        inputHandlers.push({ el, type: 'mousedown', fn: clickHandler })
      })
    }

    return () => {
      // cleanup
      inputHandlers.forEach(({ el, type, fn }) => {
        el.removeEventListener(type as any, fn as any)
      })
    }
  }, [courseId, activeTab])

  // Control hint popup visibility on Resources tab
  useEffect(() => {
    if (activeTab === 'resources') {
      // slight delay for nicer appearance
      const t = setTimeout(() => setShowHints(true), 300)
      return () => clearTimeout(t)
    } else {
      setShowHints(false)
    }
  }, [activeTab])

  // Show congratulations popup when resources reach 100%
  useEffect(() => {
    if ((courseId === '1' || courseId === '2' || courseId === '3') && activeTab === 'resources' && effectiveProgress === 100) {
      const timer = setTimeout(() => {
        setShowCongratulations(true)
      }, 1000) // Show after 1 second delay
      return () => clearTimeout(timer)
    } else {
      setShowCongratulations(false)
    }
  }, [courseId, activeTab, effectiveProgress])

  // Prevent access to modules (Quiz) if locked
  useEffect(() => {
    if (modulesLocked && activeTab === 'modules') {
      setActiveTab('resources')
      setShowHints(true)
    }
  }, [modulesLocked, activeTab])

  return (
    <div className="course-details-page">
      {/* Header */}
      <header className="course-details-header">
        <div className="course-details-header-content">
          <div className="deped-logo-section">
            <img src={depedLogo} alt="Department of Education Logo" className="deped-logo-img" />
          </div>
          <div className="course-details-title-section">
            <h1 className="course-details-main-title">
              COURSE DETAILS
            </h1>
            <p className="course-details-subtitle">
              Professional Development Learning System
            </p>
          </div>
          <div className="course-details-actions">
            <button className="back-button" onClick={handleBackToCourses}>
              ← Back to Courses
            </button>
            <button className="dashboard-button" onClick={handleBackToDashboard}>
              🏠 Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="course-details-main">
        <div className="course-details-container">
          {/* Course Header */}
          <section className="course-header-section">
            <div className="course-header-content">
              <div className="course-basic-info">
                <div className="course-category-badge">
                  {courseData.category}
                </div>
                <h2 className="course-title">{courseData.title}</h2>
                <p className="course-subtitle">{courseData.subtitle}</p>
                


              </div>
            </div>
          </section>

          {/* Navigation Tabs */}
          <section className="course-tabs-section">
            <nav className="course-tabs">
              <button 
                className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <span style={{ marginRight: '0.5rem' }}>📖</span>
                Overview
              </button>
              <button 
                className={`tab-button ${activeTab === 'modules' ? 'active' : ''} ${modulesLocked || quizDisabled ? 'locked' : ''}`}
                onClick={() => {
                  if (modulesLocked || quizDisabled) {
                    setShowHints(true)
                    setActiveTab('resources')
                    return
                  }
                  setActiveTab('modules')
                }}
                aria-disabled={modulesLocked || quizDisabled}
                title={modulesLocked || quizDisabled ? 'Complete Resources to unlock Quiz' : 'Open Quiz'}
              >
                <span style={{ marginRight: '0.5rem' }}>{modulesLocked || quizDisabled ? '' : '📝'}</span>
                Quiz
              </button>
              <button 
                className={`tab-button ${activeTab === 'progress' ? 'active' : ''} ${!certificateUnlocked ? 'locked' : ''}`}
                onClick={() => {
                  if (!certificateUnlocked) return
                  setActiveTab('progress')
                }}
                aria-disabled={!certificateUnlocked}
                title={certificateUnlocked ? 'View Certificate' : 'Pass the quiz to enable Certificate'}
              >
                <span style={{ marginRight: '0.5rem' }}>{!certificateUnlocked ? '' : '🎓'}</span>
                Certificate
              </button>
              <button 
                className={`tab-button ${activeTab === 'resources' ? 'active' : ''}`}
                onClick={() => setActiveTab('resources')}
              >
                <span style={{ marginRight: '0.5rem' }}>📚</span>
                Resources
              </button>
            </nav>
          </section>

          {/* Tab Content */}
          <section className="tab-content-section">
            {activeTab === 'overview' && (
              <div className="tab-content overview-content">
                {/* Hero Section */}
                <div className="content-card" style={{ 
                  background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', 
                  color: 'white',
                  padding: '2.5rem',
                  borderRadius: '20px',
                  boxShadow: '0 20px 40px rgba(30, 60, 114, 0.3)',
                  marginBottom: '2rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '3rem' }}>🎓</span>
                    <div>
                      <h3 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.5rem', color: 'white' }}>
                        How to Earn Your Certificate
                      </h3>
                      <p style={{ fontSize: '1.1rem', opacity: '0.95', margin: 0 }}>
                        Complete the following requirements to earn your Certificate of Completion for <strong>{courseData.title}</strong>
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Steps Section */}
                <div className="content-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                  <h3 className="content-title" style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: '700', 
                    marginBottom: '2rem',
                    textAlign: 'center',
                    color: '#1e3c72'
                  }}>
                    📋 Certificate Requirements
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Step 1 */}
                    <div style={{
                      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                      borderRadius: '16px',
                      padding: '1.5rem',
                      border: '2px solid #bae6fd',
                      boxShadow: '0 4px 12px rgba(14, 165, 233, 0.1)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <div style={{ 
                        position: 'absolute', 
                        top: '-10px', 
                        left: '20px', 
                        background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                        color: 'white',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '20px',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        boxShadow: '0 4px 8px rgba(14, 165, 233, 0.3)'
                      }}>
                        STEP 1
                      </div>
                      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', marginTop: '1rem' }}>
                        <div style={{ 
                          fontSize: '3rem', 
                          minWidth: '60px',
                          textAlign: 'center',
                          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                        }}>📚</div>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ 
                            fontSize: '1.3rem', 
                            fontWeight: '700', 
                            color: '#0c4a6e',
                            marginBottom: '0.5rem'
                          }}>Complete Resources</h4>
                          <p style={{ 
                            fontSize: '1rem', 
                            color: '#0c4a6e', 
                            lineHeight: '1.6',
                            margin: 0
                          }}>
                            Study all course materials and complete all required activities in the Resources tab. Your progress must reach <strong>100% completion</strong> before you can proceed to the quiz.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div style={{
                      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                      borderRadius: '16px',
                      padding: '1.5rem',
                      border: '2px solid #fcd34d',
                      boxShadow: '0 4px 12px rgba(251, 191, 36, 0.1)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <div style={{ 
                        position: 'absolute', 
                        top: '-10px', 
                        left: '20px', 
                        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                        color: 'white',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '20px',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        boxShadow: '0 4px 8px rgba(245, 158, 11, 0.3)'
                      }}>
                        STEP 2
                      </div>
                      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', marginTop: '1rem' }}>
                        <div style={{ 
                          fontSize: '3rem', 
                          minWidth: '60px',
                          textAlign: 'center',
                          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                        }}>📝</div>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ 
                            fontSize: '1.3rem', 
                            fontWeight: '700', 
                            color: '#78350f',
                            marginBottom: '0.5rem'
                          }}>Pass the Quiz</h4>
                          <p style={{ 
                            fontSize: '1rem', 
                            color: '#78350f', 
                            lineHeight: '1.6',
                            margin: 0
                          }}>
                            Take the course quiz and achieve a passing score of <strong>80% or higher</strong>. You have up to <strong>3 attempts</strong> to pass the assessment.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div style={{
                      background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
                      borderRadius: '16px',
                      padding: '1.5rem',
                      border: '2px solid #86efac',
                      boxShadow: '0 4px 12px rgba(34, 197, 94, 0.1)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <div style={{ 
                        position: 'absolute', 
                        top: '-10px', 
                        left: '20px', 
                        background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                        color: 'white',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '20px',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        boxShadow: '0 4px 8px rgba(34, 197, 94, 0.3)'
                      }}>
                        STEP 3
                      </div>
                      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', marginTop: '1rem' }}>
                        <div style={{ 
                          fontSize: '3rem', 
                          minWidth: '60px',
                          textAlign: 'center',
                          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                        }}>🎓</div>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ 
                            fontSize: '1.3rem', 
                            fontWeight: '700', 
                            color: '#14532d',
                            marginBottom: '0.5rem'
                          }}>Claim Your Certificate</h4>
                          <p style={{ 
                            fontSize: '1rem', 
                            color: '#14532d', 
                            lineHeight: '1.6',
                            margin: 0
                          }}>
                            Once you pass the quiz, proceed to the Certificate tab to view, print, or download your official <strong>Certificate of Completion</strong>.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Course Info Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem', maxWidth: '800px', margin: '0 auto 2rem' }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
                    padding: '2rem',
                    borderRadius: '16px',
                    border: '2px solid #e9d5ff',
                    boxShadow: '0 4px 12px rgba(168, 85, 247, 0.1)',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>⏱️</div>
                    <h4 style={{ fontSize: '0.9rem', color: '#6b21a8', fontWeight: '600', marginBottom: '0.5rem' }}>DURATION</h4>
                    <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#4c1d95', margin: 0 }}>{courseData.duration}</p>
                  </div>

                  <div style={{
                    background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
                    padding: '2rem',
                    borderRadius: '16px',
                    border: '2px solid #fecaca',
                    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.1)',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>✅</div>
                    <h4 style={{ fontSize: '0.9rem', color: '#991b1b', fontWeight: '600', marginBottom: '0.5rem' }}>PASSING SCORE</h4>
                    <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#7f1d1d', margin: 0 }}>80%</p>
                  </div>
                </div>

                {/* Important Notes */}
                <div className="content-card" style={{ 
                  background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)',
                  border: '2px solid #fed7aa',
                  borderRadius: '16px',
                  padding: '2rem',
                  boxShadow: '0 4px 12px rgba(251, 146, 60, 0.1)'
                }}>
                  <h3 style={{ 
                    fontSize: '1.4rem', 
                    fontWeight: '700', 
                    color: '#7c2d12',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{ fontSize: '1.8rem' }}>💡</span>
                    Important Notes
                  </h3>
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    <div style={{ 
                      display: 'flex', 
                      gap: '1rem', 
                      alignItems: 'flex-start',
                      background: 'white',
                      padding: '1rem',
                      borderRadius: '12px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                    }}>
                      <span style={{ fontSize: '1.5rem', minWidth: '32px' }}>⚠️</span>
                      <p style={{ margin: 0, color: '#7c2d12', lineHeight: '1.6' }}>
                        Complete all resources in <strong>sequential order</strong> - fields are unlocked as you progress.
                      </p>
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      gap: '1rem', 
                      alignItems: 'flex-start',
                      background: 'white',
                      padding: '1rem',
                      borderRadius: '12px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                    }}>
                      <span style={{ fontSize: '1.5rem', minWidth: '32px' }}>🔒</span>
                      <p style={{ margin: 0, color: '#7c2d12', lineHeight: '1.6' }}>
                        The Quiz tab will remain <strong>locked</strong> until you complete 100% of the Resources.
                      </p>
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      gap: '1rem', 
                      alignItems: 'flex-start',
                      background: 'white',
                      padding: '1rem',
                      borderRadius: '12px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                    }}>
                      <span style={{ fontSize: '1.5rem', minWidth: '32px' }}>📊</span>
                      <p style={{ margin: 0, color: '#7c2d12', lineHeight: '1.6' }}>
                        Your progress is <strong>automatically saved</strong> - you can return anytime to continue.
                      </p>
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      gap: '1rem', 
                      alignItems: 'flex-start',
                      background: 'white',
                      padding: '1rem',
                      borderRadius: '12px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                    }}>
                      <span style={{ fontSize: '1.5rem', minWidth: '32px' }}>🎯</span>
                      <p style={{ margin: 0, color: '#7c2d12', lineHeight: '1.6' }}>
                        If you fail the quiz <strong>3 times</strong>, your progress will reset and the quiz will be disabled.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'modules' && (
              <div className="tab-content modules-content">
                <div className="content-card">
                  <h3 className="content-title">
                    {courseId === '1' && 'Course 1 Quiz: The DepEd Non-Teaching Personnel'}
                    {courseId === '2' && 'Course 2 Quiz: DepEd Citizens Charter'}
                    {courseId === '3' && 'Course 3 Quiz: Administrative Procedures and Office Protocols'}
                  </h3>
                  
                  {courseId === '1' ? (
                    <div className={`quiz-container ${Object.keys(quizAnswers).length === 10 ? 'quiz-completed' : ''}`}>
                      <div className="quiz-instructions">
                        <h4>Instructions:</h4>
                        <ul>
                          <li>Answer all questions to the best of your ability</li>
                          <li>Read each question carefully before selecting your answer</li>
                          <li>You can review and change your answers before submitting</li>
                          <li>Click "Submit Quiz" when you're ready to complete the assessment</li>
                        </ul>
                      </div>

                      <div className="quiz-progress">
                        <div className="quiz-progress-bar">
                          <div className="quiz-progress-fill" style={{ width: `${quizProgress}%` }}></div>
                        </div>
                        <div className="quiz-progress-text">{Object.keys(quizAnswers).length} of 10 questions answered</div>
                      </div>
                      <div className="quiz-questions">
                        <div className="question-item" data-question-number="1">
                          <h4 className="question-title">1. What is the main purpose of Republic Act No. 9155, also known as the Governance of Basic Education Act of 2001?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="a" 
                                checked={quizAnswers.q1 === 'a'}
                                onChange={() => handleQuizAnswer('q1', 'a')}
                              />
                              <span>A) To establish new schools across the country</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="b" 
                                checked={quizAnswers.q1 === 'b'}
                                onChange={() => handleQuizAnswer('q1', 'b')}
                              />
                              <span>B) To rename the Department of Education, Culture and Sports to the Department of Education (DepEd) and decentralize governance</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="c" 
                                checked={quizAnswers.q1 === 'c'}
                                onChange={() => handleQuizAnswer('q1', 'c')}
                              />
                              <span>C) To increase the budget for education programs</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="d" 
                                checked={quizAnswers.q1 === 'd'}
                                onChange={() => handleQuizAnswer('q1', 'd')}
                              />
                              <span>D) To eliminate the concept of shared governance in education</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 2 */}
                        <div className="question-item" data-question-number="2">
                          <h4 className="question-title">2. Which principle is promoted by Republic Act No. 9155, indicating that each unit in the Department of Education has specific roles and responsibilities?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="a" 
                                checked={quizAnswers.q2 === 'a'}
                                onChange={() => handleQuizAnswer('q2', 'a')}
                              />
                              <span>A) Centralized governance</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="b" 
                                checked={quizAnswers.q2 === 'b'}
                                onChange={() => handleQuizAnswer('q2', 'b')}
                              />
                              <span>B) Hierarchical authority</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="c" 
                                checked={quizAnswers.q2 === 'c'}
                                onChange={() => handleQuizAnswer('q2', 'c')}
                              />
                              <span>C) Shared governance</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="d" 
                                checked={quizAnswers.q2 === 'd'}
                                onChange={() => handleQuizAnswer('q2', 'd')}
                              />
                              <span>D) Autonomous operation</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 3 */}
                        <div className="question-item" data-question-number="3">
                          <h4 className="question-title">3. What is the primary purpose of the Department of Education's Central Office as outlined in RA No. 9155?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="a" 
                                checked={quizAnswers.q3 === 'a'}
                                onChange={() => handleQuizAnswer('q3', 'a')}
                              />
                              <span>A) To directly manage local schools and classrooms.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="b" 
                                checked={quizAnswers.q3 === 'b'}
                                onChange={() => handleQuizAnswer('q3', 'b')}
                              />
                              <span>B) To exercise overall authority and supervision over the department's operations and mandate.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="c" 
                                checked={quizAnswers.q3 === 'c'}
                                onChange={() => handleQuizAnswer('q3', 'c')}
                              />
                              <span>C) To handle only the financial aspects of the education system.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="d" 
                                checked={quizAnswers.q3 === 'd'}
                                onChange={() => handleQuizAnswer('q3', 'd')}
                              />
                              <span>D) To oversee only the national sports programs in schools.</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 4 */}
                        <div className="question-item" data-question-number="4">
                          <h4 className="question-title">4. Which of the following is NOT a specific function of the Department of Education's Central Office as described?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="a" 
                                checked={quizAnswers.q4 === 'a'}
                                onChange={() => handleQuizAnswer('q4', 'a')}
                              />
                              <span>A) Set overall education agenda, directions, and policies.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="b" 
                                checked={quizAnswers.q4 === 'b'}
                                onChange={() => handleQuizAnswer('q4', 'b')}
                              />
                              <span>B) Oversee the operations of individual classrooms daily.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="c" 
                                checked={quizAnswers.q4 === 'c'}
                                onChange={() => handleQuizAnswer('q4', 'c')}
                              />
                              <span>C) Formulate systems and standards for national adoption.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="d" 
                                checked={quizAnswers.q4 === 'd'}
                                onChange={() => handleQuizAnswer('q4', 'd')}
                              />
                              <span>D) Build partnerships with LGUs and NGOs.</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 5 */}
                        <div className="question-item" data-question-number="5">
                          <h4 className="question-title">5. What was the primary goal of Republic Act No. 9155, issued in August 2001?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="a" 
                                checked={quizAnswers.q5 === 'a'}
                                onChange={() => handleQuizAnswer('q5', 'a')}
                              />
                              <span>A) To centralize the governance of education at the national level</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="b" 
                                checked={quizAnswers.q5 === 'b'}
                                onChange={() => handleQuizAnswer('q5', 'b')}
                              />
                              <span>B) To establish the authority and accountability of various levels of the Department of Education and decentralize governance</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="c" 
                                checked={quizAnswers.q5 === 'c'}
                                onChange={() => handleQuizAnswer('q5', 'c')}
                              />
                              <span>C) To reduce the number of schools and learning centers in the country</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="d" 
                                checked={quizAnswers.q5 === 'd'}
                                onChange={() => handleQuizAnswer('q5', 'd')}
                              />
                              <span>D) To eliminate the Department of Education and replace it with a new agency</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 6 */}
                        <div className="question-item" data-question-number="6">
                          <h4 className="question-title">6. What was the main purpose of Executive Order No. 366 issued in October 2004?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="a" 
                                checked={quizAnswers.q6 === 'a'}
                                onChange={() => handleQuizAnswer('q6', 'a')}
                              />
                              <span>A) To expand the functions of the Department of Education</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="b" 
                                checked={quizAnswers.q6 === 'b'}
                                onChange={() => handleQuizAnswer('q6', 'b')}
                              />
                              <span>B) To focus government efforts on core services and improve efficiency through rationalization of agencies and functions</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="c" 
                                checked={quizAnswers.q6 === 'c'}
                                onChange={() => handleQuizAnswer('q6', 'c')}
                              />
                              <span>C) To increase the budget of the Department of Education</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="d" 
                                checked={quizAnswers.q6 === 'd'}
                                onChange={() => handleQuizAnswer('q6', 'd')}
                              />
                              <span>D) To establish new schools across the country</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 7 */}
                        <div className="question-item" data-question-number="7">
                          <h4 className="question-title">7. What was the primary basis for the development of the rationalized organizational structures and staffing patterns in the Department of Education (DepEd)?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="a" 
                                checked={quizAnswers.q7 === 'a'}
                                onChange={() => handleQuizAnswer('q7', 'a')}
                              />
                              <span>A) The personal preferences of the Department heads</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="b" 
                                checked={quizAnswers.q7 === 'b'}
                                onChange={() => handleQuizAnswer('q7', 'b')}
                              />
                              <span>B) A thorough study by the DepEd Change Management Team (CMT) on current structures, functions, staffing, education reforms, and policies</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="c" 
                                checked={quizAnswers.q7 === 'c'}
                                onChange={() => handleQuizAnswer('q7', 'c')}
                              />
                              <span>C) Random organizational changes to improve aesthetics</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="d" 
                                checked={quizAnswers.q7 === 'd'}
                                onChange={() => handleQuizAnswer('q7', 'd')}
                              />
                              <span>D) International education standards without regard to local policies</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 8 */}
                        <div className="question-item" data-question-number="8">
                          <h4 className="question-title">8. Which organizational strand in the DepEd focuses on ensuring the delivery of a relevant, responsive, and effective basic education curriculum?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="a" 
                                checked={quizAnswers.q8 === 'a'}
                                onChange={() => handleQuizAnswer('q8', 'a')}
                              />
                              <span>A) Strategic Management</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="b" 
                                checked={quizAnswers.q8 === 'b'}
                                onChange={() => handleQuizAnswer('q8', 'b')}
                              />
                              <span>B) Governance and Operations</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="c" 
                                checked={quizAnswers.q8 === 'c'}
                                onChange={() => handleQuizAnswer('q8', 'c')}
                              />
                              <span>C) Curriculum and Instruction</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="d" 
                                checked={quizAnswers.q8 === 'd'}
                                onChange={() => handleQuizAnswer('q8', 'd')}
                              />
                              <span>D) Legal and Legislative Affairs</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 9 */}
                        <div className="question-item" data-question-number="9">
                          <h4 className="question-title">9. Which of the following is NOT a function of the Schools Division Office (SDO)?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="a" 
                                checked={quizAnswers.q9 === 'a'}
                                onChange={() => handleQuizAnswer('q9', 'a')}
                              />
                              <span>A) Implementation of the education agenda and policies</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="b" 
                                checked={quizAnswers.q9 === 'b'}
                                onChange={() => handleQuizAnswer('q9', 'b')}
                              />
                              <span>B) Management of the curriculum implementation</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="c" 
                                checked={quizAnswers.q9 === 'c'}
                                onChange={() => handleQuizAnswer('q9', 'c')}
                              />
                              <span>C) Conducting national examinations for all students</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="d" 
                                checked={quizAnswers.q9 === 'd'}
                                onChange={() => handleQuizAnswer('q9', 'd')}
                              />
                              <span>D) Building communities of schools and learning centers</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 10 */}
                        <div className="question-item" data-question-number="10">
                          <h4 className="question-title">10. How are Schools Division Offices (SDOs) categorized?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="a" 
                                checked={quizAnswers.q10 === 'a'}
                                onChange={() => handleQuizAnswer('q10', 'a')}
                              />
                              <span>A) By geographic location only</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="b" 
                                checked={quizAnswers.q10 === 'b'}
                                onChange={() => handleQuizAnswer('q10', 'b')}
                              />
                              <span>B) By size classification: small, medium, or large</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="c" 
                                checked={quizAnswers.q10 === 'c'}
                                onChange={() => handleQuizAnswer('q10', 'c')}
                              />
                              <span>C) By the number of students served</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="d" 
                                checked={quizAnswers.q10 === 'd'}
                                onChange={() => handleQuizAnswer('q10', 'd')}
                              />
                              <span>D) By the level of technology used in the schools</span>
                            </label>
                          </div>
                        </div>
                        
                      </div>
                      <div className="quiz-actions">
                        <button className="quiz-button secondary" onClick={handleReviewAnswers}>Review Answers</button>
                        <button className="quiz-button primary" onClick={handleSubmitQuiz}>Submit Quiz</button>
                      </div>

                      {/* Quiz Results Modal */}
                      {showQuizResults && quizScore !== null && (
                        <div className="quiz-results-overlay">
                          <div className="quiz-results-modal">
                            <div className="quiz-results-content">
                              <div className="quiz-results-icon">
                                {quizScore >= 80 ? '🎉' : quizScore >= 60 ? '👍' : '📚'}
                              </div>
                              <h3 className="quiz-results-title">
                                {quizScore >= 80 ? 'Excellent!' : quizScore >= 60 ? 'Good Job!' : 'Keep Learning!'}
                              </h3>
                              <div className="quiz-score-display">
                                <span className="quiz-score-number">{quizScore}%</span>
                                <span className="quiz-score-label">Score</span>
                              </div>
                              <div className="quiz-meta">
                                <span className="quiz-pass">Passing: 80%</span>
                                <span className="quiz-attempts">Attempt: {Math.min(quizAttempts, 3)} out of 3</span>
                              </div>
                              <p className="quiz-results-message">
                                {quizScore >= 80 
                                  ? 'Congratulations! You have successfully completed the quiz with an excellent score.'
                                  : quizScore >= 60 
                                  ? 'Well done! You have a good understanding of the material.'
                                  : 'Don\'t worry! Review the course materials and try again to improve your score.'
                                }
                              </p>
                              {quizScore >= 80 && (
                                <div className="quiz-claim-note">
                                  You may now claim the certificate.
                                </div>
                              )}
                              <div className="quiz-results-actions">
                                {quizScore >= 80 && (
                                  <button className="quiz-button primary" onClick={() => {
                                    setCertificateUnlocked(true)
                                    setShowQuizResults(false)
                                    setActiveTab('progress')
                                  }}>
                                    Claim Certificate
                                  </button>
                                )}
                                {quizScore < 80 && (
                                  <button className="quiz-button primary" onClick={() => {
                                    setShowQuizResults(false)
                                    setQuizScore(null)
                                    setQuizAnswers({})
                                    setQuizProgress(0)
                                  }}>
                                    Retake Quiz
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Attempts Exceeded Modal */}
                      {showAttemptsExceeded && (
                        <div className="quiz-results-overlay">
                          <div className="quiz-results-modal">
                            <div className="quiz-results-content">
                              <div className="quiz-results-icon">⚠️</div>
                              <h3 className="quiz-results-title">Maximum Attempts Reached</h3>
                              <p className="quiz-results-message">
                                That course progress will go back to zero and the quiz tab will be disabled.
                              </p>
                              <div className="quiz-results-actions">
                                <button className="quiz-button primary" onClick={handleAttemptsExceededConfirm}>Confirm</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : courseId === '2' ? (
                    <div className={`quiz-container ${Object.keys(quizAnswers).length === 15 ? 'quiz-completed' : ''}`}>
                      <div className="quiz-instructions">
                        <h4>Instructions:</h4>
                        <ul>
                          <li>Answer all questions to the best of your ability</li>
                          <li>Read each question carefully before selecting your answer</li>
                          <li>You can review and change your answers before submitting</li>
                          <li>Click "Submit Quiz" when you're ready to complete the assessment</li>
                        </ul>
                      </div>
                      <div className="quiz-progress">
                        <div className="quiz-progress-bar">
                          <div className="quiz-progress-fill" style={{ width: `${(Object.keys(quizAnswers).length/15)*100}%` }}></div>
                        </div>
                        <div className="quiz-progress-text">{Object.keys(quizAnswers).length} of 15 questions answered</div>
                      </div>
                      <div className="quiz-questions">
                        {/* C2 Q1-5 */}
                        <div className="question-item" data-question-number="1">
  <h4 className="question-title">1. What is the primary purpose of the Philippine Educational Placement Test (PEPT)?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q1" 
        value="a" 
        checked={quizAnswers.q1 === 'a'}
        onChange={() => handleQuizAnswer('q1', 'a')}
      />
      <span>A) To accelerate students to higher grades</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q1" 
        value="b" 
        checked={quizAnswers.q1 === 'b'}
        onChange={() => handleQuizAnswer('q1', 'b')}
      />
      <span>B) To establish that students have met learning standards for specific grade levels</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q1" 
        value="c" 
        checked={quizAnswers.q1 === 'c'}
        onChange={() => handleQuizAnswer('q1', 'c')}
      />
      <span>C) To replace the annual standardized testing</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q1" 
        value="d" 
        checked={quizAnswers.q1 === 'd'}
        onChange={() => handleQuizAnswer('q1', 'd')}
      />
      <span>D) To evaluate teacher performance</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="2">
  <h4 className="question-title">2. Which agency oversees the issuance of the Certificate of Rating (COR) for the PEPT?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q2" 
        value="a" 
        checked={quizAnswers.q2 === 'a'}
        onChange={() => handleQuizAnswer('q2', 'a')}
      />
      <span>A) Department of the Interior and Local Government</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q2" 
        value="b" 
        checked={quizAnswers.q2 === 'b'}
        onChange={() => handleQuizAnswer('q2', 'b')}
      />
      <span>B) Bureau of Education Assessment (BEA)</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q2" 
        value="c" 
        checked={quizAnswers.q2 === 'c'}
        onChange={() => handleQuizAnswer('q2', 'c')}
      />
      <span>C) Civil Service Commission</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q2" 
        value="d" 
        checked={quizAnswers.q2 === 'd'}
        onChange={() => handleQuizAnswer('q2', 'd')}
      />
      <span>D) Department of Foreign Affairs</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="3">
  <h4 className="question-title">3. How long does it typically take to process the online request for a Certificate of Rating (COR) via the online system?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q3" 
        value="a" 
        checked={quizAnswers.q3 === 'a'}
        onChange={() => handleQuizAnswer('q3', 'a')}
      />
      <span>A) 1 day</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q3" 
        value="b" 
        checked={quizAnswers.q3 === 'b'}
        onChange={() => handleQuizAnswer('q3', 'b')}
      />
      <span>B) 3 days</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q3" 
        value="c" 
        checked={quizAnswers.q3 === 'c'}
        onChange={() => handleQuizAnswer('q3', 'c')}
      />
      <span>C) 5 days</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q3" 
        value="d" 
        checked={quizAnswers.q3 === 'd'}
        onChange={() => handleQuizAnswer('q3', 'd')}
      />
      <span>D) 7 days</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="4">
  <h4 className="question-title">4. Which of the following is NOT a requirement for onsite PEPT registration for new applicants?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q4" 
        value="a" 
        checked={quizAnswers.q4 === 'a'}
        onChange={() => handleQuizAnswer('q4', 'a')}
      />
      <span>A) Original and photocopy of the permanent school record</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q4" 
        value="b" 
        checked={quizAnswers.q4 === 'b'}
        onChange={() => handleQuizAnswer('q4', 'b')}
      />
      <span>B) Original birth certificate authenticated by PSA or Local Civil Registrar</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q4" 
        value="c" 
        checked={quizAnswers.q4 === 'c'}
        onChange={() => handleQuizAnswer('q4', 'c')}
      />
      <span>C) Two recent 1x1 ID pictures with name tags</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q4" 
        value="d" 
        checked={quizAnswers.q4 === 'd'}
        onChange={() => handleQuizAnswer('q4', 'd')}
      />
      <span>D) A letter of recommendation from the school principal</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="5">
  <h4 className="question-title">5. What is the fee for retaking the PEPT?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q5" 
        value="a" 
        checked={quizAnswers.q5 === 'a'}
        onChange={() => handleQuizAnswer('q5', 'a')}
      />
      <span>A) Php 100</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q5" 
        value="b" 
        checked={quizAnswers.q5 === 'b'}
        onChange={() => handleQuizAnswer('q5', 'b')}
      />
      <span>B) Php 150</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q5" 
        value="c" 
        checked={quizAnswers.q5 === 'c'}
        onChange={() => handleQuizAnswer('q5', 'c')}
      />
      <span>C) Php 200</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q5" 
        value="d" 
        checked={quizAnswers.q5 === 'd'}
        onChange={() => handleQuizAnswer('q5', 'd')}
      />
      <span>D) Php 250</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="6">
  <h4 className="question-title">6. Who can avail of the assessment data request via the BEA-EAD online service?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q6" 
        value="a" 
        checked={quizAnswers.q6 === 'a'}
        onChange={() => handleQuizAnswer('q6', 'a')}
      />
      <span>A) Only DepEd employees</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q6" 
        value="b" 
        checked={quizAnswers.q6 === 'b'}
        onChange={() => handleQuizAnswer('q6', 'b')}
      />
      <span>B) Private sector, NGOs, student researchers, and other stakeholders</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q6" 
        value="c" 
        checked={quizAnswers.q6 === 'c'}
        onChange={() => handleQuizAnswer('q6', 'c')}
      />
      <span>C) Only students and parents</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q6" 
        value="d" 
        checked={quizAnswers.q6 === 'd'}
        onChange={() => handleQuizAnswer('q6', 'd')}
      />
      <span>D) Only government officials</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="7">
  <h4 className="question-title">7. What is the fee for the verification and re-issuance of a Certificate of Rating (COR) for an individual?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q7" 
        value="a" 
        checked={quizAnswers.q7 === 'a'}
        onChange={() => handleQuizAnswer('q7', 'a')}
      />
      <span>A) Php 25</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q7" 
        value="b" 
        checked={quizAnswers.q7 === 'b'}
        onChange={() => handleQuizAnswer('q7', 'b')}
      />
      <span>B) Php 50</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q7" 
        value="c" 
        checked={quizAnswers.q7 === 'c'}
        onChange={() => handleQuizAnswer('q7', 'c')}
      />
      <span>C) Php 75</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q7" 
        value="d" 
        checked={quizAnswers.q7 === 'd'}
        onChange={() => handleQuizAnswer('q7', 'd')}
      />
      <span>D) Php 100</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="8">
  <h4 className="question-title">8. Which division handles the evaluation of applications for accreditation or re-accreditation of private entities seeking to join the DepEd Automatic Payroll Deduction System (APDS)?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q8" 
        value="a" 
        checked={quizAnswers.q8 === 'a'}
        onChange={() => handleQuizAnswer('q8', 'a')}
      />
      <span>A) Legal Division</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q8" 
        value="b" 
        checked={quizAnswers.q8 === 'b'}
        onChange={() => handleQuizAnswer('q8', 'b')}
      />
      <span>B) Records Division</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q8" 
        value="c" 
        checked={quizAnswers.q8 === 'c'}
        onChange={() => handleQuizAnswer('q8', 'c')}
      />
      <span>C) Employee Accounts Management Division (EAMD)</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q8" 
        value="d" 
        checked={quizAnswers.q8 === 'd'}
        onChange={() => handleQuizAnswer('q8', 'd')}
      />
      <span>D) Policy, Planning and Research Division</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="9">
  <h4 className="question-title">9. How many regional offices are there under the Department of Education's management structure?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q9" 
        value="a" 
        checked={quizAnswers.q9 === 'a'}
        onChange={() => handleQuizAnswer('q9', 'a')}
      />
      <span>A) 10</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q9" 
        value="b" 
        checked={quizAnswers.q9 === 'b'}
        onChange={() => handleQuizAnswer('q9', 'b')}
      />
      <span>B) 12</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q9" 
        value="c" 
        checked={quizAnswers.q9 === 'c'}
        onChange={() => handleQuizAnswer('q9', 'c')}
      />
      <span>C) 16</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q9" 
        value="d" 
        checked={quizAnswers.q9 === 'd'}
        onChange={() => handleQuizAnswer('q9', 'd')}
      />
      <span>D) 20</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="10">
  <h4 className="question-title">10. Which of the following services is NOT provided by the Public Affairs Service-Publications Division?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q10" 
        value="a" 
        checked={quizAnswers.q10 === 'a'}
        onChange={() => handleQuizAnswer('q10', 'a')}
      />
      <span>A) Issuance of Advisory</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q10" 
        value="b" 
        checked={quizAnswers.q10 === 'b'}
        onChange={() => handleQuizAnswer('q10', 'b')}
      />
      <span>B) Issuance of Memorandum and Orders</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q10" 
        value="c" 
        checked={quizAnswers.q10 === 'c'}
        onChange={() => handleQuizAnswer('q10', 'c')}
      />
      <span>C) Processing of Disbursement Vouchers</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q10" 
        value="d" 
        checked={quizAnswers.q10 === 'd'}
        onChange={() => handleQuizAnswer('q10', 'd')}
      />
      <span>D) Provision of copies of DepEd issuances</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="11">
  <h4 className="question-title">11. In the process of requesting documents through the Records Division online system, how long does it usually take to receive the requested document?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q11" 
        value="a" 
        checked={quizAnswers.q11 === 'a'}
        onChange={() => handleQuizAnswer('q11', 'a')}
      />
      <span>A) 1 day</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q11" 
        value="b" 
        checked={quizAnswers.q11 === 'b'}
        onChange={() => handleQuizAnswer('q11', 'b')}
      />
      <span>B) 2 days and 15 minutes</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q11" 
        value="c" 
        checked={quizAnswers.q11 === 'c'}
        onChange={() => handleQuizAnswer('q11', 'c')}
      />
      <span>C) 3 days</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q11" 
        value="d" 
        checked={quizAnswers.q11 === 'd'}
        onChange={() => handleQuizAnswer('q11', 'd')}
      />
      <span>D) 5 days</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="12">
  <h4 className="question-title">12. Which document is required when submitting a formal complaint of an administrative offense against a DepEd official?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q12" 
        value="a" 
        checked={quizAnswers.q12 === 'a'}
        onChange={() => handleQuizAnswer('q12', 'a')}
      />
      <span>A) Original complaint letter under oath with a certification of non-forum shopping</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q12" 
        value="b" 
        checked={quizAnswers.q12 === 'b'}
        onChange={() => handleQuizAnswer('q12', 'b')}
      />
      <span>B) Copy of the employee's performance review</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q12" 
        value="c" 
        checked={quizAnswers.q12 === 'c'}
        onChange={() => handleQuizAnswer('q12', 'c')}
      />
      <span>C) A letter from a government agency</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q12" 
        value="d" 
        checked={quizAnswers.q12 === 'd'}
        onChange={() => handleQuizAnswer('q12', 'd')}
      />
      <span>D) A notarized affidavit of the complainant's relationship to the accused</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="13">
  <h4 className="question-title">13. What is the maximum number of resubmissions allowed for recognition applications by Learning Service Providers (LSPs)?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q13" 
        value="a" 
        checked={quizAnswers.q13 === 'a'}
        onChange={() => handleQuizAnswer('q13', 'a')}
      />
      <span>A) 1</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q13" 
        value="b" 
        checked={quizAnswers.q13 === 'b'}
        onChange={() => handleQuizAnswer('q13', 'b')}
      />
      <span>B) 2</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q13" 
        value="c" 
        checked={quizAnswers.q13 === 'c'}
        onChange={() => handleQuizAnswer('q13', 'c')}
      />
      <span>C) 3</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q13" 
        value="d" 
        checked={quizAnswers.q13 === 'd'}
        onChange={() => handleQuizAnswer('q13', 'd')}
      />
      <span>D) 4</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="14">
  <h4 className="question-title">14. Which office is responsible for issuing official memoranda, orders, and other issuances signed by the Secretary?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q14" 
        value="a" 
        checked={quizAnswers.q14 === 'a'}
        onChange={() => handleQuizAnswer('q14', 'a')}
      />
      <span>A) Office of the Secretary</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q14" 
        value="b" 
        checked={quizAnswers.q14 === 'b'}
        onChange={() => handleQuizAnswer('q14', 'b')}
      />
      <span>B) Records Division</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q14" 
        value="c" 
        checked={quizAnswers.q14 === 'c'}
        onChange={() => handleQuizAnswer('q14', 'c')}
      />
      <span>C) Public Affairs Service</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q14" 
        value="d" 
        checked={quizAnswers.q14 === 'd'}
        onChange={() => handleQuizAnswer('q14', 'd')}
      />
      <span>D) Legal Division</span>
    </label>
  </div>
</div>

<div className="question-item" data-question-number="15">
  <h4 className="question-title">15. What is the required fee for the FOI request through walk-in at the Public Assistance Action Center?</h4>
  <div className="question-options">
    <label className="option-label">
      <input 
        type="radio" 
        name="q15" 
        value="a" 
        checked={quizAnswers.q15 === 'a'}
        onChange={() => handleQuizAnswer('q15', 'a')}
      />
      <span>A) Php 25</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q15" 
        value="b" 
        checked={quizAnswers.q15 === 'b'}
        onChange={() => handleQuizAnswer('q15', 'b')}
      />
      <span>B) Php 50</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q15" 
        value="c" 
        checked={quizAnswers.q15 === 'c'}
        onChange={() => handleQuizAnswer('q15', 'c')}
      />
      <span>C) Php 100</span>
    </label>
    <label className="option-label">
      <input 
        type="radio" 
        name="q15" 
        value="d" 
        checked={quizAnswers.q15 === 'd'}
        onChange={() => handleQuizAnswer('q15', 'd')}
      />
      <span>D) Php 150</span>
    </label>
  </div>
</div>


 {showQuizResults && quizScore !== null && (
                        <div className="quiz-results-overlay">
                          <div className="quiz-results-modal">
                            <div className="quiz-results-content">
                              <div className="quiz-results-icon">
                                {quizScore >= 80 ? '🎉' : quizScore >= 60 ? '👍' : '📚'}
                              </div>
                              <h3 className="quiz-results-title">
                                {quizScore >= 80 ? 'Excellent!' : quizScore >= 60 ? 'Good Job!' : 'Keep Learning!'}
                              </h3>
                              <div className="quiz-score-display">
                                <span className="quiz-score-number">{quizScore}%</span>
                                <span className="quiz-score-label">Score</span>
                              </div>
                              <div className="quiz-meta">
                                <span className="quiz-pass">Passing: 80%</span>
                                <span className="quiz-attempts">Attempt: {Math.min(quizAttempts, 3)} out of 3</span>
                              </div>
                              <p className="quiz-results-message">
                                {quizScore >= 80 
                                  ? 'Congratulations! You have successfully completed the quiz with an excellent score.'
                                  : quizScore >= 60 
                                  ? 'Well done! You have a good understanding of the material.'
                                  : 'Don\'t worry! Review the course materials and try again to improve your score.'
                                }
                              </p>
                              {quizScore >= 80 && (
                                <div className="quiz-claim-note">
                                  You may now claim the certificate.
                                </div>
                              )}
                              <div className="quiz-results-actions">
                                {quizScore >= 80 && (
                                  <button className="quiz-button primary" onClick={() => {
                                    setCertificateUnlocked(true)
                                    setShowQuizResults(false)
                                    setActiveTab('progress')
                                  }}>
                                    Claim Certificate
                                  </button>
                                )}
                                {quizScore < 80 && (
                                  <button className="quiz-button primary" onClick={() => {
                                    setShowQuizResults(false)
                                    setQuizScore(null)
                                    setQuizAnswers({})
                                    setQuizProgress(0)
                                  }}>
                                    Retake Quiz
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    
                        

                       
                      </div>
                      <div className="quiz-actions">
                        <button className="quiz-button secondary" onClick={handleReviewAnswersCourse2}>Review Answers</button>
                        <button className="quiz-button primary" onClick={handleSubmitQuizCourse2}>Submit Quiz</button>
                      </div>
                    </div>
                  ) : courseId === '3' ? (
                    <div className={`quiz-container ${Object.keys(quizAnswers).length === 15 ? 'quiz-completed' : ''}`}>
                      <div className="quiz-instructions">
                        <h4>Instructions:</h4>
                        <ul>
                          <li>Answer all questions to the best of your ability</li>
                          <li>Read each question carefully before selecting your answer</li>
                          <li>You can review and change your answers before submitting</li>
                          <li>Click "Submit Quiz" when you're ready to complete the assessment</li>
                        </ul>
                      </div>
                      <div className="quiz-progress">
                        <div className="quiz-progress-bar">
                          <div className="quiz-progress-fill" style={{ width: `${(Object.keys(quizAnswers).length/15)*100}%` }}></div>
                        </div>
                        <div className="quiz-progress-text">{Object.keys(quizAnswers).length} of 15 questions answered</div>
                      </div>
                      <div className="quiz-questions">
                        {/* Course 3 Quiz Questions */}
                        <div className="question-item" data-question-number="1">
                          <h4 className="question-title">1. Who are the primary disciplining authorities in the Department of Education?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="a" 
                                checked={quizAnswers.q1 === 'a'}
                                onChange={() => handleQuizAnswer('q1', 'a')}
                              />
                              <span>A) The Secretary and the Regional Directors in their respective regions</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="b" 
                                checked={quizAnswers.q1 === 'b'}
                                onChange={() => handleQuizAnswer('q1', 'b')}
                              />
                              <span>B) The School Principals and Teachers</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="c" 
                                checked={quizAnswers.q1 === 'c'}
                                onChange={() => handleQuizAnswer('q1', 'c')}
                              />
                              <span>C) The Civil Service Commission and the Ombudsman</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="d" 
                                checked={quizAnswers.q1 === 'd'}
                                onChange={() => handleQuizAnswer('q1', 'd')}
                              />
                              <span>D) The President of the Philippines</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="2">
                          <h4 className="question-title">2. Which of the following grounds can lead to disciplinary action against DepEd personnel?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="a" 
                                checked={quizAnswers.q2 === 'a'}
                                onChange={() => handleQuizAnswer('q2', 'a')}
                              />
                              <span>A) Dishonesty</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="b" 
                                checked={quizAnswers.q2 === 'b'}
                                onChange={() => handleQuizAnswer('q2', 'b')}
                              />
                              <span>B) Oppression</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="c" 
                                checked={quizAnswers.q2 === 'c'}
                                onChange={() => handleQuizAnswer('q2', 'c')}
                              />
                              <span>C) Neglect of duty</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="d" 
                                checked={quizAnswers.q2 === 'd'}
                                onChange={() => handleQuizAnswer('q2', 'd')}
                              />
                              <span>D) All of the above</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="3">
                          <h4 className="question-title">3. Who has original and exclusive jurisdiction over administrative cases against Presidential appointees of DepEd?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="a" 
                                checked={quizAnswers.q3 === 'a'}
                                onChange={() => handleQuizAnswer('q3', 'a')}
                              />
                              <span>A) The Regional Director</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="b" 
                                checked={quizAnswers.q3 === 'b'}
                                onChange={() => handleQuizAnswer('q3', 'b')}
                              />
                              <span>B) The Secretary of Education</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="c" 
                                checked={quizAnswers.q3 === 'c'}
                                onChange={() => handleQuizAnswer('q3', 'c')}
                              />
                              <span>C) The Civil Service Commission</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="d" 
                                checked={quizAnswers.q3 === 'd'}
                                onChange={() => handleQuizAnswer('q3', 'd')}
                              />
                              <span>D) The President of the Philippines</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="4">
                          <h4 className="question-title">4. What must a complaint contain according to the rules?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="a" 
                                checked={quizAnswers.q4 === 'a'}
                                onChange={() => handleQuizAnswer('q4', 'a')}
                              />
                              <span>A) The complainant's full name and address</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="b" 
                                checked={quizAnswers.q4 === 'b'}
                                onChange={() => handleQuizAnswer('q4', 'b')}
                              />
                              <span>B) A narration of relevant facts and documentary evidence</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="c" 
                                checked={quizAnswers.q4 === 'c'}
                                onChange={() => handleQuizAnswer('q4', 'c')}
                              />
                              <span>C) Certification of non-forum shopping</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="d" 
                                checked={quizAnswers.q4 === 'd'}
                                onChange={() => handleQuizAnswer('q4', 'd')}
                              />
                              <span>D) All of the above</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="5">
                          <h4 className="question-title">5. When can administrative proceedings be commenced?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="a" 
                                checked={quizAnswers.q5 === 'a'}
                                onChange={() => handleQuizAnswer('q5', 'a')}
                              />
                              <span>A) Only upon the filing of a verified complaint</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="b" 
                                checked={quizAnswers.q5 === 'b'}
                                onChange={() => handleQuizAnswer('q5', 'b')}
                              />
                              <span>B) Motu proprio by the Secretary, Regional Director, or Schools Division Superintendent, or upon sworn complaint</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="c" 
                                checked={quizAnswers.q5 === 'c'}
                                onChange={() => handleQuizAnswer('q5', 'c')}
                              />
                              <span>C) Only after a court summons</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="d" 
                                checked={quizAnswers.q5 === 'd'}
                                onChange={() => handleQuizAnswer('q5', 'd')}
                              />
                              <span>D) Only during the school year</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="6">
                          <h4 className="question-title">6. What is the required form of a complaint?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="a" 
                                checked={quizAnswers.q6 === 'a'}
                                onChange={() => handleQuizAnswer('q6', 'a')}
                              />
                              <span>A) Verbal and informal</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="b" 
                                checked={quizAnswers.q6 === 'b'}
                                onChange={() => handleQuizAnswer('q6', 'b')}
                              />
                              <span>B) Under oath, written in clear and simple language</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="c" 
                                checked={quizAnswers.q6 === 'c'}
                                onChange={() => handleQuizAnswer('q6', 'c')}
                              />
                              <span>C) Only in legal jargon</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="d" 
                                checked={quizAnswers.q6 === 'd'}
                                onChange={() => handleQuizAnswer('q6', 'd')}
                              />
                              <span>D) Only in the form of a video recording</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="7">
                          <h4 className="question-title">7. How long does the investigator have to commence and complete the fact-finding or preliminary investigation?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="a" 
                                checked={quizAnswers.q7 === 'a'}
                                onChange={() => handleQuizAnswer('q7', 'a')}
                              />
                              <span>A) Commence within 1 day; complete within 10 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="b" 
                                checked={quizAnswers.q7 === 'b'}
                                onChange={() => handleQuizAnswer('q7', 'b')}
                              />
                              <span>B) Commence within 5 days; complete within 30 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="c" 
                                checked={quizAnswers.q7 === 'c'}
                                onChange={() => handleQuizAnswer('q7', 'c')}
                              />
                              <span>C) Commence within 10 days; complete within 60 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="d" 
                                checked={quizAnswers.q7 === 'd'}
                                onChange={() => handleQuizAnswer('q7', 'd')}
                              />
                              <span>D) No specific time frame</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="8">
                          <h4 className="question-title">8. What happens if the respondent fails to submit his Counter-Affidavit within three days after receipt of the order?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="a" 
                                checked={quizAnswers.q8 === 'a'}
                                onChange={() => handleQuizAnswer('q8', 'a')}
                              />
                              <span>A) The case is dismissed automatically</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="b" 
                                checked={quizAnswers.q8 === 'b'}
                                onChange={() => handleQuizAnswer('q8', 'b')}
                              />
                              <span>B) The respondent is considered to have waived his right to file a Counter-Affidavit</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="c" 
                                checked={quizAnswers.q8 === 'c'}
                                onChange={() => handleQuizAnswer('q8', 'c')}
                              />
                              <span>C) The investigation is postponed indefinitely</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="d" 
                                checked={quizAnswers.q8 === 'd'}
                                onChange={() => handleQuizAnswer('q8', 'd')}
                              />
                              <span>D) The respondent is immediately suspended</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="9">
                          <h4 className="question-title">9. Who generally composes the Formal Investigation Committee when the respondent is a teacher?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="a" 
                                checked={quizAnswers.q9 === 'a'}
                                onChange={() => handleQuizAnswer('q9', 'a')}
                              />
                              <span>A) The Regional Director alone</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="b" 
                                checked={quizAnswers.q9 === 'b'}
                                onChange={() => handleQuizAnswer('q9', 'b')}
                              />
                              <span>B) The Schools Division Superintendent or authorized representative, a teachers' organization representative, and a supervisor of the division</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="c" 
                                checked={quizAnswers.q9 === 'c'}
                                onChange={() => handleQuizAnswer('q9', 'c')}
                              />
                              <span>C) The Civil Service Commission members</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="d" 
                                checked={quizAnswers.q9 === 'd'}
                                onChange={() => handleQuizAnswer('q9', 'd')}
                              />
                              <span>D) The President of the Philippines</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="10">
                          <h4 className="question-title">10. How many days does the Formal Investigation Committee have to finish its investigation after its creation?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="a" 
                                checked={quizAnswers.q10 === 'a'}
                                onChange={() => handleQuizAnswer('q10', 'a')}
                              />
                              <span>A) 10 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="b" 
                                checked={quizAnswers.q10 === 'b'}
                                onChange={() => handleQuizAnswer('q10', 'b')}
                              />
                              <span>B) 20 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="c" 
                                checked={quizAnswers.q10 === 'c'}
                                onChange={() => handleQuizAnswer('q10', 'c')}
                              />
                              <span>C) 30 days, unless extended</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="d" 
                                checked={quizAnswers.q10 === 'd'}
                                onChange={() => handleQuizAnswer('q10', 'd')}
                              />
                              <span>D) 60 days</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="11">
                          <h4 className="question-title">11. During the formal investigation, how must witnesses' affidavits be identified?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q11" 
                                value="a" 
                                checked={quizAnswers.q11 === 'a'}
                                onChange={() => handleQuizAnswer('q11', 'a')}
                              />
                              <span>A) They need not be identified</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q11" 
                                value="b" 
                                checked={quizAnswers.q11 === 'b'}
                                onChange={() => handleQuizAnswer('q11', 'b')}
                              />
                              <span>B) They must be identified and affirmed by the witness</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q11" 
                                value="c" 
                                checked={quizAnswers.q11 === 'c'}
                                onChange={() => handleQuizAnswer('q11', 'c')}
                              />
                              <span>C) They are only accepted if notarized outside the hearing</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q11" 
                                value="d" 
                                checked={quizAnswers.q11 === 'd'}
                                onChange={() => handleQuizAnswer('q11', 'd')}
                              />
                              <span>D) They must be presented in person only</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="12">
                          <h4 className="question-title">12. What is the effect of a failure to appear during the Pre-Hearing Conference?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q12" 
                                value="a" 
                                checked={quizAnswers.q12 === 'a'}
                                onChange={() => handleQuizAnswer('q12', 'a')}
                              />
                              <span>A) The case is automatically dismissed</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q12" 
                                value="b" 
                                checked={quizAnswers.q12 === 'b'}
                                onChange={() => handleQuizAnswer('q12', 'b')}
                              />
                              <span>B) The absent party cannot participate further</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q12" 
                                value="c" 
                                checked={quizAnswers.q12 === 'c'}
                                onChange={() => handleQuizAnswer('q12', 'c')}
                              />
                              <span>C) The case may still proceed, and the absent party may be allowed to submit evidence later if a valid cause is shown</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q12" 
                                value="d" 
                                checked={quizAnswers.q12 === 'd'}
                                onChange={() => handleQuizAnswer('q12', 'd')}
                              />
                              <span>D) The respondent is automatically guilty</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="13">
                          <h4 className="question-title">13. How long does the disciplining authority have to render a decision after receiving the investigation report?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q13" 
                                value="a" 
                                checked={quizAnswers.q13 === 'a'}
                                onChange={() => handleQuizAnswer('q13', 'a')}
                              />
                              <span>A) 10 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q13" 
                                value="b" 
                                checked={quizAnswers.q13 === 'b'}
                                onChange={() => handleQuizAnswer('q13', 'b')}
                              />
                              <span>B) 15 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q13" 
                                value="c" 
                                checked={quizAnswers.q13 === 'c'}
                                onChange={() => handleQuizAnswer('q13', 'c')}
                              />
                              <span>C) 30 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q13" 
                                value="d" 
                                checked={quizAnswers.q13 === 'd'}
                                onChange={() => handleQuizAnswer('q13', 'd')}
                              />
                              <span>D) 60 days</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="14">
                          <h4 className="question-title">14. Which of the following penalties is considered a "light offense" under the Rules?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q14" 
                                value="a" 
                                checked={quizAnswers.q14 === 'a'}
                                onChange={() => handleQuizAnswer('q14', 'a')}
                              />
                              <span>A) Dismissal</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q14" 
                                value="b" 
                                checked={quizAnswers.q14 === 'b'}
                                onChange={() => handleQuizAnswer('q14', 'b')}
                              />
                              <span>B) Reprimand or censure</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q14" 
                                value="c" 
                                checked={quizAnswers.q14 === 'c'}
                                onChange={() => handleQuizAnswer('q14', 'c')}
                              />
                              <span>C) Suspension exceeding 30 days</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q14" 
                                value="d" 
                                checked={quizAnswers.q14 === 'd'}
                                onChange={() => handleQuizAnswer('q14', 'd')}
                              />
                              <span>D) Forfeiture of retirement benefits</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="15">
                          <h4 className="question-title">15. What is the effect of a final exoneration by the Civil Service Commission?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q15" 
                                value="a" 
                                checked={quizAnswers.q15 === 'a'}
                                onChange={() => handleQuizAnswer('q15', 'a')}
                              />
                              <span>A) The penalty is still enforced</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q15" 
                                value="b" 
                                checked={quizAnswers.q15 === 'b'}
                                onChange={() => handleQuizAnswer('q15', 'b')}
                              />
                              <span>B) The penalties are refunded or nullified, and the employee is restored to their position with back pay</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q15" 
                                value="c" 
                                checked={quizAnswers.q15 === 'c'}
                                onChange={() => handleQuizAnswer('q15', 'c')}
                              />
                              <span>C) The employee is transferred to another agency</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q15" 
                                value="d" 
                                checked={quizAnswers.q15 === 'd'}
                                onChange={() => handleQuizAnswer('q15', 'd')}
                              />
                              <span>D) The case is ignored</span>
                            </label>
                          </div>
                        </div>

                        {showQuizResults && quizScore !== null && (
                          <div className="quiz-results-overlay">
                            <div className="quiz-results-modal">
                              <div className="quiz-results-content">
                                <div className="quiz-results-icon">
                                  {quizScore >= 80 ? '🎉' : quizScore >= 60 ? '👍' : '📚'}
                                </div>
                                <h3 className="quiz-results-title">
                                  {quizScore >= 80 ? 'Excellent!' : quizScore >= 60 ? 'Good Job!' : 'Keep Learning!'}
                                </h3>
                                <div className="quiz-score-display">
                                  <span className="quiz-score-number">{quizScore}%</span>
                                  <span className="quiz-score-label">Score</span>
                                </div>
                                <div className="quiz-meta">
                                  <span className="quiz-pass">Passing: 80%</span>
                                  <span className="quiz-attempts">Attempt: {Math.min(quizAttempts, 3)} out of 3</span>
                                </div>
                                <p className="quiz-results-message">
                                  {quizScore >= 80 
                                    ? 'Congratulations! You have successfully completed the quiz with an excellent score.'
                                    : quizScore >= 60 
                                    ? 'Well done! You have a good understanding of the material.'
                                    : 'Don\'t worry! Review the course materials and try again to improve your score.'
                                  }
                                </p>
                                {quizScore >= 80 && (
                                  <div className="quiz-claim-note">
                                    You may now claim the certificate.
                                  </div>
                                )}
                                <div className="quiz-results-actions">
                                  {quizScore >= 80 && (
                                    <button className="quiz-button primary" onClick={() => {
                                      setCertificateUnlocked(true)
                                      setShowQuizResults(false)
                                      setActiveTab('progress')
                                    }}>
                                      Claim Certificate
                                    </button>
                                  )}
                                  {quizScore < 80 && (
                                    <button className="quiz-button primary" onClick={() => {
                                      setShowQuizResults(false)
                                      setQuizScore(null)
                                      setQuizAnswers({})
                                      setQuizProgress(0)
                                    }}>
                                      Retake Quiz
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Attempts Exceeded Modal */}
                        {showAttemptsExceeded && (
                          <div className="quiz-results-overlay">
                            <div className="quiz-results-modal">
                              <div className="quiz-results-content">
                                <div className="quiz-results-icon">⚠️</div>
                                <h3 className="quiz-results-title">Maximum Attempts Reached</h3>
                                <p className="quiz-results-message">
                                  That course progress will go back to zero and the quiz tab will be disabled.
                                </p>
                                <div className="quiz-results-actions">
                                  <button className="quiz-button primary" onClick={handleAttemptsExceededConfirm}>Confirm</button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="quiz-actions">
                        <button className="quiz-button secondary" onClick={handleReviewAnswersCourse3}>Review Answers</button>
                        <button className="quiz-button primary" onClick={handleSubmitQuizCourse3}>Submit Quiz</button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="tab-content progress-content">
                <div className="content-card">
                  <h3 className="content-title">Certificate of Completion</h3>
                  <div className="certificate-card" id="certificate-area">
                    {/* Decorative corner ornaments */}
                    <div className="cert-corner cert-corner-tl"></div>
                    <div className="cert-corner cert-corner-tr"></div>
                    <div className="cert-corner cert-corner-bl"></div>
                    <div className="cert-corner cert-corner-br"></div>
                    
                    {/* Watermark seal */}
                    <img src={depedLogo} alt="DepEd Seal" className="certificate-seal" />
                    
                    <div className="certificate-frame">
                      {/* Top decorative line */}
                      <div className="cert-decorative-line cert-line-top"></div>
                      
                      <div className="certificate-ribbon">
                        <div className="ribbon-shine"></div>
                        <span className="ribbon-text">Certificate of Completion</span>
                      </div>
                      
                      <div className="certificate-header">
                        <div className="cert-logo-wrapper">
                          <img src={depedLogo} alt="DepEd Logo" className="cert-logo" />
                        </div>
                        <div className="cert-org">Republic of the Philippines</div>
                        <div className="cert-org-main">Department of Education</div>
                        <div className="cert-subtitle">Non-Teaching Personnel Induction Program</div>
                        <div className="cert-subtitle-small">Professional Development Learning System</div>
                      </div>
                      
                      {/* Decorative divider */}
                      <div className="cert-divider">
                        <span className="cert-divider-ornament">❖</span>
                      </div>
                      
                      <div className="certificate-body">
                        <div className="cert-text cert-text-intro">This is to certify that</div>
                        <div className="cert-recipient-wrapper">
                          <div className="cert-recipient">Your Name</div>
                          <div className="cert-recipient-underline"></div>
                        </div>
                        <div className="cert-text cert-text-main">has successfully completed the requirements for</div>
                        <div className="cert-course-wrapper">
                          <div className="cert-course">{courseData.title}</div>
                        </div>
                        
                        <div className="cert-achievement">
                          <div className="cert-achievement-item">
                            <div className="achievement-icon">📚</div>
                            <div className="achievement-label">Course Completed</div>
                          </div>
                          <div className="cert-achievement-item">
                            <div className="achievement-icon">✓</div>
                            <div className="achievement-label">Quiz Passed</div>
                          </div>
                          <div className="cert-achievement-item">
                            <div className="achievement-icon">⭐</div>
                            <div className="achievement-label">Certificate Earned</div>
                          </div>
                        </div>
                        
                        <div className="cert-meta-enhanced">
                          <div className="cert-meta-item">
                            <span className="meta-label">Date of Completion:</span>
                            <span className="meta-value">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                          </div>
                          <div className="cert-meta-item">
                            <span className="meta-label">Course Duration:</span>
                            <span className="meta-value">{courseData.duration}</span>
                          </div>
                          <div className="cert-meta-item">
                            <span className="meta-label">Certificate ID:</span>
                            <span className="meta-value">NTPIP-{courseId}-{new Date().getFullYear()}-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Decorative divider */}
                      <div className="cert-divider cert-divider-bottom">
                        <span className="cert-divider-ornament">❖</span>
                      </div>
                      
                      <div className="certificate-footer">
                        <div className="cert-signatures">
                          <div className="cert-signature">
                            <div className="signature-line"></div>
                            <div className="signature-name">{courseData.instructor || 'Course Instructor'}</div>
                            <div className="signature-title">Course Instructor</div>
                          </div>
                          <div className="cert-signature cert-signature-center">
                            <div className="cert-seal-placeholder">
                              <div className="seal-circle">
                                <div className="seal-text">OFFICIAL SEAL</div>
                              </div>
                            </div>
                          </div>
                          <div className="cert-signature">
                            <div className="signature-line"></div>
                            <div className="signature-name">Schools Division Superintendent</div>
                            <div className="signature-title">Authorized Signatory</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Bottom decorative line */}
                      <div className="cert-decorative-line cert-line-bottom"></div>
                      
                      {/* Certificate verification footer */}
                      <div className="cert-verification">
                        <small>This certificate can be verified at www.deped.gov.ph/verify</small>
                      </div>
                    </div>
                  </div>
                  <div className="cert-actions no-print">
                    <button className="download-pdf-button" onClick={handlePrintCertificate}>
                      <span>🖨️</span> Print Certificate
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="tab-content resources-content">
                <div className="content-card">
                  <h3 className="content-title">Course Resources</h3>
                    <aside className="side-hints progress-hints no-print" role="note" aria-live="polite">
                      <h4 className="hints-title">Progress</h4>
                      <div className="ph-bar">
                        <div className="ph-fill" style={{ width: `${effectiveProgress}%` }}></div>
                      </div>
                      <div className="ph-value">{effectiveProgress}%</div>
                      <div className="ph-instruction">
                        {effectiveProgress < 100 ? (
                          <span className="instruction-text">Complete to proceed to quiz</span>
                        ) : (
                          <span className="instruction-complete">✓ Ready for quiz!</span>
                        )}
                      </div>
                    </aside>
                    {showHints && (
                      <aside className="side-hints" role="note" aria-live="polite">
                        <button className="hints-close" aria-label="Close hints" onClick={() => setShowHints(false)}>×</button>
                        <h4 className="hints-title">Tips</h4>
                        <ul className="hints-list">
                          <li>Complete fields in order; the next unlocks after the current.</li>
                          <li>Your progress updates automatically as you type.</li>
                          <li>You can return anytime and continue where you stopped.</li>
                          <li>Quiz unlocks when Resources reach 100% completion.</li>
                        </ul>
                      </aside>
                    )}
                  
                    {/* Congratulations Popup */}
                    {(courseId === '1' || courseId === '2' || courseId === '3') && showCongratulations && (
                      <div className="congratulations-popup">
                        <div className="congratulations-content">
                          <div className="congratulations-icon">🎉</div>
                          <h3 className="congratulations-title">Congratulations!</h3>
                          <p className="congratulations-message">
                            You have successfully completed all resources! You can now proceed to the Quiz section.
                          </p>
                          <button className="congratulations-button" onClick={handleProceedToQuiz}>
                            Proceed to Quiz
                          </button>
                          <button className="congratulations-close" onClick={() => setShowCongratulations(false)}>
                            ×
                          </button>
                        </div>
                      </div>
                    )}
                  
                  
                  
                  {courseId !== '2' && courseId !== '3' && (
                  /* Course Content Section */
                  <div className="course-content-section">
                    
                    <div className="course-content">
                      <div className="course-cover">
                        <img src={course1Cover} alt="Course 1 Cover - The DepEd Non-Teaching Personnel" className="course-cover-img" />
                      </div>
                      <div className="content-page">
                        <h3 className="page-title">Course 1: The DepEd Non-Teaching Personnel</h3>
                        
                        <div className="introduction-section">
                          <h4 className="section-heading">Introduction</h4>
                          <p className="welcome-text">
                            WELCOME TO COURSE 1 of the Non-Teaching Personnel Induction Program. This course introduces you to the Department of Education and its organizational structures, including the specific roles of the different bureaus, offices, and units. It also presents relevant laws and administrative processes surrounding teachers' roles, responsibilities, and rights. Lastly, this course orients NTP's on the salaries, incentives, and other benefits of DepEd teachers.
                          </p>
                        </div>
                        
                        <div className="session-section">
                          <h4 className="session-title">Session 1: The Philippine Public Education System</h4>
                          <div className="key-topic">
                            <h5 className="topic-title">Key Topic 1: Historical Perspective of the Philippine Educational System</h5>
                            <p className="topic-content">
                              As part of the Department of Education, it is essential to be knowledgeable about the history and background of the organization. In doing so, you will be able to know how the department came about and what changes took place in response to the challenges of the times. Read the article found in the DepEd website and process your understanding through the activity below. You can access the website through this link: <a href="https://www.deped.gov.ph/about-deped/history/" target="_blank" rel="noopener noreferrer" className="external-link">https://www.deped.gov.ph/about-deped/history/</a>
                            </p>
                          </div>
                        </div>
                        
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 1:</h4>
                          <p className="task-description">
                            Identify the turning points in the history of public education in the Philippines. The pre-colonial era and the Spanish colonial period are already done for you.
                          </p>
                          
                          <div className="task-table-container">
                            <h5 className="table-title">Stages of Development</h5>
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Stages of Development<br/><span className="header-subtitle">(What are the different time periods identified in the article?)</span></div>
                                <div className="header-cell">Events<br/><span className="header-subtitle">(What are the educational developments brought by this time period?)</span></div>
                                <div className="header-cell">Implications<br/><span className="header-subtitle">(How does this affect the succeeding public education system?)</span></div>
                              </div>
                              
                              <div className="table-row">
                                <div className="table-cell">Pre-colonial Period</div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter educational developments..."
                                    rows={3}
                                  ></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter implications..."
                                    rows={3}
                                  ></textarea>
                                </div>
                              </div>
                              
                              <div className="table-row">
                                <div className="table-cell">Spanish Colonial Period</div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter educational developments..."
                                    rows={3}
                                  ></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter implications..."
                                    rows={3}
                                  ></textarea>
                                </div>
                              </div>
                              
                              <div className="table-row">
                                <div className="table-cell">American Colonial Rule</div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter educational developments..."
                                    rows={3}
                                  ></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter implications..."
                                    rows={3}
                                  ></textarea>
                                </div>
                              </div>
                              
                              <div className="table-row">
                                <div className="table-cell">Contemporary Society (Third Republic-Present)</div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter educational developments..."
                                    rows={3}
                                  ></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter implications..."
                                    rows={3}
                                  ></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Page 4 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">Key Topic 3: The Governance of Basic Education Act</h5>
                            <p className="topic-content">
                              The Republic Act No. 9155, otherwise known as the Governance of Basic Education Act of 2001, renames the Department of Education, Culture and Sports to Department of Education (DepEd). The law also serves as a framework decentralizing governance to the field and making the schools and learning centers (LCs) the “heart of the education system.” It promotes the principle of shared governance which recognizes that every unit in the Department of Education has a particular role, task, and responsibility inherent in the office and for which it is principally accountable for outcomes.
                            </p>
                            <p className="topic-content">
                              To carry out the goals of the department, the DepEd has organized itself into two major structural components:
                            </p>
                            <ul className="topic-content">
                              <li>the Central Office that maintains the overall administration of basic education at the national level; and</li>
                              <li>the Field Offices - the regions, divisions, schools, and LCs – that are responsible for the regional and local coordination and administration of the Department’s mandate.</li>
                            </ul>
                            <p className="topic-content">
                              The governance of basic education shall begin at the Central Office (CO) and will be transmitted to the Field Offices where the policy and principle for the governance of basic education shall be translated into programs, projects, and services developed, adopted, and offered to fit local needs. Thus, the principles of accountability and transparency shall be operationalized in the performance of functions and responsibilities in these offices.
                            </p>
                          </div>
                        </div>

                        {/* Page 5 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">Read the excerpt from the RA No. 9155</h5>
                            <p className="topic-content"><strong>SEC. 3. Purposes and Objectives. –</strong> The purposes and objectives of this Act are:</p>
                            <ul className="topic-content">
                              <li>to provide the framework for the governance of basic education, which shall set the general directions for educational policies and standards and establish authority, accountability, and responsibility for achieving higher learning outcomes;</li>
                              <li>to define roles and responsibilities of, and provide resources to, the field offices which shall implement educational programs, projects, and services in communities they serve;</li>
                              <li>to make schools and learning centers the most important vehicle for the teaching and learning of national values and for developing in the Filipino learners love of country and pride in its rich heritage;</li>
                              <li>to ensure that schools and learning centers receive the kind of focused attention they deserve and that educational programs, projects, and services take into account the interests of all members of the community;</li>
                              <li>to enable the schools and learning centers to reflect the values of the community by allowing teachers/ learning facilitators and other staff to have the flexibility to serve the needs of the learners;</li>
                              <li>to encourage local initiatives for the improvement of schools and learning centers and to provide the means by which these improvements may be achieved and sustained; and</li>
                              <li>to establish schools and learning centers as facilities where school children are able to learn a range of core competencies prescribed for elementary and high school education programs or where the out-of-school youth and adult learners are provided alternative learning programs and receive accreditation for at least the equivalent of a high school education.</li>
                            </ul>
                          </div>
                        </div>

                        {/* Page 6 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">Key Topic 1: The DepEd Management Structure</h5>
                            <p className="topic-content">
                              The Department of Education is organized to enable the department to carry on its true mandate as stipulated in RA No. 9155 otherwise known as the Governance of Basic Education Act of 2001.
                            </p>
                            <p className="topic-content">
                              The Department of Education’s Central Office shall exercise overall authority and supervision over the operations of the department and the attainment of its mandate. Specifically, the office is designated to:
                            </p>
                            <ul className="topic-content">
                              <li>set overall education agenda, directions, and policies;</li>
                              <li>formulate systems and standards for national adoption;</li>
                              <li>perform investment programming;</li>
                              <li>articulate national frameworks to guide the organization in the performance of its core functions and the provision of support;</li>
                              <li>oversee quality assurance and performance accountability; and</li>
                              <li>build partnerships with the Local Government Units (LGUs) & Non-Governmental Organizations (NGOs).</li>
                            </ul>
                            <p className="topic-content">
                              Study the DepEd Organizational Structure by visiting the DepEd website: <a href="https://www.deped.gov.ph/about-deped/central-office/" target="_blank" rel="noopener noreferrer" className="external-link">https://www.deped.gov.ph/about-deped/central-office/</a>.
                            </p>
                          </div>
                        </div>

                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 1: Policy Reading</h4>
                          <div className="key-topic">
                            <h5 className="topic-title">A. The DepEd Rationalization Program</h5>
                            <p className="topic-content">
                              The DepEd Rationalization Program is an effort to efficiently maximize the department’s functions so it can focus on attaining its vision, mission, objectives, and its core business—education.
                            </p>
                            <p className="topic-content">
                              For DepEd to focus on its core business, there is a need to reiterate the goals of the DepEd Rationalization Plan concerning the different organization levels of the department. The goals are as follows:
                            </p>
                            <ul className="topic-content">
                              <li>have a more efficient and effective central office that focuses on policy making, standards- setting, and overall leadership of the department;</li>
                              <li>have a re-engineered regional office that focuses on localization of policies, performs quality assurance, and fulfills its duties as the technical support hub of its divisions; and</li>
                              <li>have a re-engineered division office that focuses on field leadership and supervision to better support the schools in delivering education services to the learners.</li>
                            </ul>
                            <p className="topic-content">
                              The DepEd Rationalization Program, is one of the key steps undertaken by the Department to better manage the implementation of the K to 12 Basic Education Program.
                            </p>
                          </div>
                        </div>

                        {/* Page 7 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">The NTP Induction Program - Core Course 1</h5>
                            <h5 className="topic-title">B. New Organizational Structures of the Central, Regional, and Schools Division Offices of the Department of Education</h5>
                            <p className="topic-content">
                              The DepEd Order No. 52, s. 2015, also known as the New Organizational Structures of the Central, Regional, and Schools Division Offices of the Department of Education has the following purpose:
                            </p>
                            <ul className="topic-content">
                              <li>(a) focusing government efforts on the exercise of its fundamental functions of establishing and providing the appropriate social, political, and economic environment within which development can prosper;</li>
                              <li>(b) transforming the bureaucracy into an effective and efficient institution for the delivery of core public services; and</li>
                              <li>(c) ensuring the long-term sustainability of core government services through resource mobilization and cost-effective public expenditure management.</li>
                            </ul>
                            <p className="topic-content">
                              Study the DepEd Central Office Organizational Structure and read the following excerpt from DepEd Order No. 52, s. 2015. After reading, answer the following questions. You may answer each question in 3-5 sentences.
                            </p>
                            <p className="topic-content">
                              You may access DepEd Order no. 52, s. 2015 through this link: 
                              <a href="https://www.deped.gov.ph/wp-content/uploads/2015/10/DO_s2015_52.pdf" target="_blank" rel="noopener noreferrer" className="external-link"> https://www.deped.gov.ph/wp-content/uploads/2015/10/DO_s2015_52.pdf</a>
                            </p>
                            <h5 className="topic-title">Background</h5>
                            <ol className="topic-content">
                              <li>
                                In August 2001, Republic Act No. 9155, An Act Instituting A Framework of Governance for Basic Education, Establishing Authority and Accountability, Renaming the Department of Education, Culture and Sports as the Department of Education, and for Other Purposes, otherwise known as the Governance of Basic Education Act of 2001, was issued. It provided a framework for the governance of education, decentralizing governance to the field, and making the schools and learning centers the heart of the education system. The law also established the authority and accountability of the various organization levels of the Department of Education (DepEd).
                              </li>
                              <li>
                                In October 2004, Executive Order No. 366 (EO 366, s. 2004), Directing A Strategic Review of the Operations and Organizations of the Executive Branch and Providing Options and Incentives for Government Employees Who May Be Affected by the Rationalization of the Functions and Agencies of the Executive Branch, was issued. According to Section 2 of the said EO, the initiative aimed to: (a) focus government efforts and resources on its vital/core service; and (b) improve the quality and efficiency of government services delivery by eliminating/ minimizing overlaps and duplication, and improving agency performance through the rationalization of service delivery and support systems, and organization structure and staffing (Section 2, EO 366, s. 2004).
                              </li>
                              <li>
                                In December 2011, DepEd embarked on the review and revision of its Rationalization Plan (RP) based on RA No. 9155 and long-term reforms needed in the education sector to respond to fast-changing demands of the local and global environment.
                              </li>
                              <li>
                                On November 15, 2013, the DepEd Rationalization Plan (RP) was approved by the Department of Budget and Management (DBM). The approval included the rationalized structure and staffing pattern of offices at the central, regional, and schools division levels.
                              </li>
                            </ol>
                          </div>
                        </div>

                        {/* Page 8 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">Rationale of the Organizational Structures</h5>
                            <ol className="topic-content">
                              <li>
                                The rationalized organizational structures and staffing patterns were a result of the thorough study of the DepEd Change Management Team (CMT) on the current structures, functions, and staffing complement of the DepEd offices vis-à-vis the long-term education reforms, requirements of the learners and the changing environment, and national government policies.
                              </li>
                              <li>
                                The approved organizational structures are consistent with the provisions of RA No. 9155 in applying the principles of decentralization and shared governance to ensure accountability and relevance to the context, and development needs of the learners and stakeholders of the various organizational levels.
                              </li>
                              <li>
                                In developing the organizational structures, the DepEd CMT also identified the themes or organizational strands common to all levels of the Department. These organizational strands reflect the similarity of functions and objectives of offices and units. The organizational strands are as follows:
                              </li>
                            </ol>
                            <ol className="topic-content">
                              <li>
                                <strong>Office of the Secretary</strong><br/>
                                The Office of the Secretary (OSec) provides overall leadership and direction at the national level. Attached and support agencies to DepEd are included under the OSec.
                              </li>
                              <li>
                                <strong>Curriculum and Instruction</strong><br/>
                                This strand ensures that the organization focuses on the delivery of a relevant, responsive, and effective basic education curriculum around which all other strands and offices provide support.
                              </li>
                              <li>
                                <strong>Strategic Management</strong><br/>
                                This strand enables the organization to focus on long-term directions and interface with the internal and external environment and stakeholders.
                              </li>
                              <li>
                                <strong>Governance and Operations</strong><br/>
                                This strand ensures the capacity of the organization to continuously improve and be strategic in managing the environment for which “teaching and learning” takes place.
                              </li>
                              <li>
                                <strong>Legal and Legislative Affairs</strong><br/>
                                This strand enhances the capacity of the organization to deal with legal matters and to be proactive in moving forward its legislative agenda.
                              </li>
                              <li>
                                <strong>Finance and Administration</strong><br/>
                                This strand ensures the efficiency to support the organization as a whole to focus on its core business and thus attain its targets through the provision of finance and administrative services.
                              </li>
                            </ol>
                          </div>
                        </div>

                        {/* Page 9 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Reflective Questions</h4>
                          <div className="open-question-section">
                            <div className="question-item">
                              <label className="question-label">
                                1. Why is there a need to rationalize and restructure the Department of Education?
                              </label>
                              <textarea
                                className="question-input"
                                placeholder="Type your answer here (3–5 sentences recommended)..."
                                rows={5}
                              ></textarea>
                            </div>
                            <div className="question-item">
                              <label className="question-label">
                                2. In what ways can the restructured DepEd, through the Rationalization Program, help you as a DepEd personnel and a public-school teacher?
                              </label>
                              <textarea
                                className="question-input"
                                placeholder="Type your answer here (3–5 sentences recommended)..."
                                rows={5}
                              ></textarea>
                            </div>
                          </div>
                        </div>

                        {/* Page 10 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 2: Identification</h4>
                          <p className="task-description">
                            Read the following scenarios and determine what particular DepEd organizational strand promotes and/or helps address the following scenarios.
                          </p>
                          <div className="task-table-container">
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Scenario</div>
                                <div className="header-cell">Answers</div>
                                <div className="header-cell">Feedback</div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{textAlign: 'left'}}>
                                  Mrs. Jeanne is an Administrative Officer II assigned to a remote barrio school who is dedicated to providing support and administrative tasks to the school in a geographically isolated community in her province.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Identify the DepEd organizational strand..." rows={6}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={6}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{textAlign: 'left'}}>
                                  Ms. Jonnalyn is a permanent NTP who is facing financial challenges. Once her prior loans were paid, she directly proceeds to take out another loan. The cycle of financial debt goes on.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Identify the DepEd organizational strand..." rows={6}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={6}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{textAlign: 'left'}}>
                                  Nanette is an NTP in a low-lying school. One day, during a heavy rainfall, she was advised of class cancellations and calmly assessed the situation before she directed the class to go home.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Identify the DepEd organizational strand..." rows={6}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={6}></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Page 11 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h4 className="session-title">Session 3: The DepEd Regional Office and Schools Division Offices</h4>
                            <p className="topic-content">
                              The DepEd Regional Office works with the LGUs and educational stakeholders to develop a policy framework that reflects the needs, opportunities, and aspirations of the regional community. It provides overall field leadership to schools divisions by setting regional policy directions, standards, and strategies consistent with the national framework for the development and management of programs and projects relevant to the socio-cultural context of the region. Thus, it is responsible and accountable for building a community of schools divisions and their continuous development in order to create a collective effort to achieve the region’s goals. Specifically, the DepEd Regional Office:
                            </p>
                            <ul className="topic-content">
                              <li>sets Regional agenda, directions, and policies to address the context and needs of the region;</li>
                              <li>localizes curriculum;</li>
                              <li>adapts to or adopt the national policies, programs, and standards;</li>
                              <li>manages the Department’s mandate at the regional level and Quality Assurance;</li>
                              <li>provides technical assistance to schools’ divisions;</li>
                              <li>manages program investment and equitable allocation of resources; and</li>
                              <li>establishes and manages partnerships.</li>
                            </ul>
                            <p className="topic-content">
                              The regional offices are categorized based on size classification and shall be classified as small, medium, or large. Hence, the Organizational Structure of the Regional Office is presented in Figure 2 on the next page.
                            </p>
                          </div>
                        </div>

                        {/* Page 12 */}
                        <div className="figure-section">
                          <img 
                            src={regionalDirectorImg} 
                            alt="Organizational Structure of the Regional Office" 
                            className="figure-img" 
                          />
                          <div className="figure-caption">
                            <div>Fig. 1. Organizational Structure of the Regional Office</div>
                            <div>DO 52, s. 2015, New Organizational Structures of the Central, Regional, and Schools Division Offices of the Department of Education</div>
                          </div>
                        </div>

                        {/* Page 13 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 1: Identification</h4>
                          <p className="task-description">
                            Read each general function and identify its functional division in the Regional Office. Choose the correct answer from the choices below.
                          </p>

                          <div className="key-topic">
                            <h5 className="topic-title">Choices</h5>
                            <ul className="topic-content">
                              <li>A. Quality Assurance</li>
                              <li>B. Office of the Regional Director</li>
                              <li>C. Field Technical Assistance (FTA)</li>
                              <li>D. Human Resource Development</li>
                              <li>E. Curriculum & Learning Management</li>
                              <li>F. Education Support Services</li>
                              <li>G. Policy, Planning & Research</li>
                              <li>H. Finance</li>
                              <li>I. Administrative</li>
                            </ul>
                          </div>

                          <div className="task-table-container">
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Function</div>
                                <div className="header-cell">Answers</div>
                                <div className="header-cell">Feedback</div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  1. To ensure access, promote equity, and improve the quality of basic education in the regions and the school’s divisions by taking the lead in policy and direction setting, standard-setting and enforcement, partnership building, and networking with stakeholders of education, and by effectively and efficiently managing the financial, human, and physical resources of the region.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  3. To support the delivery of basic education programs, projects, and needed resources to the school’s divisions in order to create an environment conducive to learning and ensure learner readiness to learn through: School Health and Nutrition, Education Facilities, and Program &amp; Services (DRRM, School Sports, Guidance &amp; Counselling).
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  4. To coordinate and integrate the provision of technical assistance (TA) to schools’ divisions with the purpose of facilitating the delivery of quality basic education and creating an enabling environment for schools and learning centers.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  5. To ensure compliance with standards of quality basic education by assessing, monitoring, and evaluating the region and school’s division performances to inform decision making and guide policy directions in the region toward continuous improvement.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  6. To facilitate the implementation of education plans, policies, and standards in all areas of basic education in the region through the conduct of research studies and maintenance of Regional Education Planning and Data Management Systems.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  7. To ensure competent personnel and staff in the regional and schools division offices through efficient and effective training towards professional competencies and organizational performance.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  8. To provide the regional office with efficient, economical and effective services relating to personnel, records, receipt of correspondence, supplies, equipment, collection, disbursement, security and custody of property, and reportorial work to oversight agencies.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  9. To provide advice to the Regional Director on the financial resource of the region and provide services in budgeting, accounting, reporting, and coordinating with government oversight agencies.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Page 14 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h4 className="session-title">Key Topic 3: The Schools Division Office (SDO)</h4>
                            <p className="topic-content">
                              As the frontline office of the Department for the management of basic education delivery, the SDO supervises schools and learning centers, which are the direct implementers of educational programs for learner development. It also supervises the implementation of the set policies and programs in the schools and learning centers and provides technical support to the schools and LCs. Specifically, the SDO’s functions include:
                            </p>
                            <ul className="topic-content">
                              <li>implementation of the education agenda and policies;</li>
                              <li>management of the curriculum implementation;</li>
                              <li>provision for instructional supervision;</li>
                              <li>building of communities of schools and LCs;</li>
                              <li>offering of technical assistance to schools/LCs;</li>
                              <li>execution of equitable distribution of resources; and</li>
                              <li>establishment and management of partnerships.</li>
                            </ul>
                            <p className="topic-content">
                              The SDOs are categorized based on size classification and shall be classified as small, medium, or large. The Organizational Structure of the SDO is presented in Figure 2 on the next page.
                            </p>
                          </div>
                        </div>

                        {/* Page 15 */}
                        <div className="figure-section">
                          <img 
                            src={divisionOfficeImg} 
                            alt="Organizational Structure of the Division Office" 
                            className="figure-img" 
                          />
                          <div className="figure-caption">
                            <div>Fig. 2. Organizational Structure of the Division Office</div>
                            <div>DO 52, s. 2015, New Organizational Structures of the Central, Regional, and Schools Division Offices of the Department of Education</div>
                          </div>
                        </div>

                        {/* Page 16 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 2: Scenario Analysis</h4>
                          <p className="task-description">
                            Read each statement. Write <strong>CID</strong> if the scenario/concern is Curriculum Implementation Division-related or <strong>SGOD</strong> if it is Schools Governance and Operations Division-related.
                          </p>
                          <div className="task-table-container">
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Questions</div>
                                <div className="header-cell">Answers</div>
                                <div className="header-cell">Feedback</div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  Alyssa (AO-2) conducted and finished writing her action research in the conduct of their Continuous Improvement Plan (CIP) in eradicating the number of non-numerates in their school. She submitted it to the SDO for assessment.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="CID or SGOD" rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  Mr. Michael is the schools’ DRRM Coordinator. He prepares and submits situation reports to the SDO on any hazard affecting the school operations such as flood, conflict, fire, among others, and provides real-time updates to the SDO.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="CID or SGOD" rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  Mr. Melvin (Admin Assistant II) is assigned as the Room Examiner in the conduct of the National Achievement Test. He checks if the Room Examiners adhere to the instructions in the Examiner’s Handbook.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="CID or SGOD" rows={4}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={4}></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Page 17 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Optional Task: Reflection</h4>
                          <p className="task-description">Reflect and answer the following questions:</p>
                          <div className="open-question-section">
                            <div className="question-item">
                              <label className="question-label">
                                1. What is the relevance of knowing the DepEd organizational structure and school processes to the performance of your duties as a teacher?
                              </label>
                              <textarea className="question-input" rows={6} placeholder="Type your reflection here..."></textarea>
                            </div>
                            <div className="question-item">
                              <label className="question-label">
                                2. Why should a NTP know who to approach in addressing concerns related to his or her duties?
                              </label>
                              <textarea className="question-input" rows={6} placeholder="Type your reflection here..."></textarea>
                            </div>
                          </div>
                        </div>

                        {/* Page 18 */}
                        <div className="figure-section">
                          <img 
                            src={orgaShsImg} 
                            alt="Organizational Structure of a Large Stand-alone Senior High School" 
                            className="figure-img" 
                          />
                          <div className="figure-caption">
                            <div>Fig. 3. Organizational Structure of a Large Stand-alone Senior High School</div>
                            <div>DO 19, s. 2016, Guidelines on the Organizational Structures and Staffing Patterns of Stand-alone and Integrated Public Senior High School (SHS)</div>
                          </div>
                        </div>

                        {/* Page 19 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 1: Policy Reading</h4>
                          <p className="task-description">
                            Read through the DepEd Order No. 19, s. 2016 on Guidelines on the Organizational Structures and Staffing Patterns of Stand-alone and Integrated Public Senior High School (SHS) and read the following scenarios to identify the services provided and its function in the schools and learning centers. Determine the teaching or the non-teaching staff who does the service portrayed.
                          </p>
                          <p className="task-description">
                            You may access the DepEd Orders through this link: 
                            <a href="https://www.deped.gov.ph/orders/do-19-s-2016" target="_blank" rel="noopener noreferrer" className="external-link"> https://www.deped.gov.ph/orders/do-19-s-2016</a>
                          </p>
                          <div className="task-table-container">
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Scenario</div>
                                <div className="header-cell">Answers</div>
                                <div className="header-cell">Feedback</div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  Mr. Leo creates activities to make sure that learners and teachers access the place where reading materials and learning resources are kept. He also crafts a schedule of the classes that could visit the place. He coordinates with the School Head for the selection, acquisition, organization, and maintenance of reference and reading materials.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Identify the staff position and service/function..." rows={8}></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows={8}></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    
                  </div>
                  )}

                 
                  {/* PDF Viewer Section */}
                  <div className="pdf-viewer-section">
                    <h4 className="pdf-title">PDF Version</h4>
                  <div className="pdf-container">
                      <iframe
                      src={`${courseData.pdf}#toolbar=1&navpanes=1&scrollbar=1`}
                        title="Course PDF"
                        className="pdf-iframe"
                        width="100%"
                        height="600"
                      />
                    </div>
                    <div className="pdf-actions">
                      <a 
                      href={courseData.pdf} 
                        download="DepEd-Non-Teaching-Personnel-Course.pdf"
                        className="download-pdf-button"
                      >
                        📥 Download PDF
                      </a>
                      <button 
                      onClick={() => window.open(courseData.pdf, '_blank')}
                        className="open-pdf-button"
                      >
                        🔗 Open in New Tab
                      </button>
                    </div>
                  </div>
                  {courseId === '2' && (
                  <div className="course-content-section">
                    <div className="course-content">
                      <div className="content-page">
                        <h3 className="page-title">Course 2 Activities</h3>

                        <div className="session-section">
                          <h4 className="section-heading">1. Explain the importance of having a Citizen’s Charter in a government agency like the Department of Education. How does it benefit the public and improve service delivery?</h4>
                          <textarea className="question-input" rows={8} placeholder="Write your answer here..."></textarea>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">2. Describe the process a student or parent should follow to request a Certificate of Rating (COR) for the PEPT through the online system. Include the steps involved and the necessary requirements.</h4>
                          <textarea className="question-input" rows={8} placeholder="Write your answer here..."></textarea>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">3. Discuss the role of the Records Division in the Department of Education. How does their online system improve efficiency and accessibility for the public?</h4>
                          <textarea className="question-input" rows={8} placeholder="Write your answer here..."></textarea>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">4. Analyze the significance of transparency and accountability in government services, particularly in the issuance of documents such as certificates, permits, or reports. Use examples from the Department of Education’s services.</h4>
                          <textarea className="question-input" rows={8} placeholder="Write your answer here..."></textarea>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">5. Imagine you are a school administrator advising a parent about the procedures for requesting official documents from the Department of Education. Write a brief guide explaining the steps, requirements, and expected processing time.</h4>
                          <textarea className="question-input" rows={10} placeholder="Write your answer here..."></textarea>
                        </div>
                      </div>
                    </div>
                  </div>
                  )}

                  {courseId === '3' && (
                  <div className="course-content-section">
                    <div className="course-content">
                      <div className="content-page">
                        <h3 className="page-title">Course 3: Administrative Procedures and Office Protocols</h3>

                        <div className="session-section">
                          <h4 className="section-heading">MODULE 3: Administrative Procedures and Office Protocols</h4>
                          <h5 className="topic-title">REVISED RULES OF PROCEDURE OF THE DEPARTMENT OF EDUCATION IN ADMINISTRATIVE CASES</h5>
                          
                          <div className="key-topic">
                            <h5 className="topic-title">Section 1. Disciplining Authority</h5>
                            <p className="topic-content">
                              The disciplining authorities in the Department of Education shall be the Secretary and the Regional Directors in their respective regions. The Superintendents of Schools shall also be the disciplining authorities for administrative actions against non-teaching personnel in their respective school divisions. For disciplinary actions or administrative cases against officers and employees of the Department of Education at its Central Office and against Presidential appointees, namely: Assistant Superintendents, Superintendents, Assistant Regional Directors, Regional Directors, Assistant Secretaries and Undersecretaries of Education, the Secretary shall have original and exclusive jurisdiction. Decisions of the Secretary of Education over administrative cases against said Presidential appointees shall be subject to confirmation, disapproval or modification by the President of the Philippines.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 2. Grounds for Disciplinary Action</h5>
                            <p className="topic-content">An administrative complaint may be filed for any of the following grounds for disciplinary action:</p>
                            
                            <ul className="topic-content">
                              <li>a. Dishonesty</li>
                              <li>b. Oppression</li>
                              <li>c. Neglect of duty</li>
                              <li>d. Misconduct</li>
                              <li>e. Disgraceful and immoral conduct</li>
                              <li>f. Being notoriously undesirable</li>
                              <li>g. Discourtesy in the course of official duties</li>
                              <li>h. Inefficiency and incompetence in the performance of official duties</li>
                              <li>i. Receiving for personal use of a fee, gift or other valuable thing in the course of official duties</li>
                              <li>j. Conviction of a crime involving moral turpitude</li>
                            </ul>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 3. Procedure in Commencing Administrative Cases</h5>
                            <p className="topic-content">
                              Administrative proceedings may be commenced motu proprio by the Secretary of Education, the Regional Director, in case of DepED Officials and teaching and non-teaching personnel, and the Schools Division Superintendents in case of non-teaching personnel within their jurisdiction. Said proceedings may also be commenced upon sworn written complaint of any other persons.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 4. Form of Complaint</h5>
                            <p className="topic-content">
                              A complaint shall be under oath and shall be written in a clear, simple, and concise language so as to inform the person complained of, about the nature and cause of accusation against him to enable him to intelligently prepare his defense or answer.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 5. Content of Complaint</h5>
                            <p className="topic-content">A complaint shall contain the following:</p>
                            <ul className="topic-content">
                              <li>a. Full name and address of the complainant</li>
                              <li>b. Full name and address of the person complained as well as his position and office in the Department of Education</li>
                              <li>c. A narration of the relevant and material facts which should show the acts or omissions as allegedly committed by the person</li>
                              <li>d. Certified true copies of documentary evidence and affidavits of his witnesses if any</li>
                              <li>e. Certification or statement on non-forum shopping</li>
                            </ul>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 6. When and Where to File a Complaint</h5>
                            <p className="topic-content">
                              Sworn written administrative complaints may be filed at any time with the School Superintendents concerned for cases against non-teaching personnel in their respective divisions or with the Regional Directors concerned for cases against teachers and against their personnel at their respective regional offices or at the Legal Division of the Central Office for cases against Presidential Appointees and employees at the Central Office. The Secretary of Education can take cognizance of any complaint or administrative case filed before any office of the Department of Education.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 7. Withdrawal of the Complaint</h5>
                            <p className="topic-content">
                              The withdrawal of the complaint does not result in its outright dismissal nor in the discharge of the person complained of from any administrative liability. Where there is obvious truth or merit to the allegations in the complaint or where there is documentary evidence that would tend to prove the guilt of the person complained of, the same should be given due course.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 8. Actions on the Complaint</h5>
                            <p className="topic-content">The disciplining authority shall take the following actions:</p>
                            <ul className="topic-content">
                              <li>a. The disciplining authority concerned shall dismiss outright a complaint if on its face, there is obviously no truth or merit to the allegations therein.</li>
                              <li>b. The Disciplining Authority shall also dismiss the complaint if the same is not in accordance with the required form and/or if it does not comply with the required content of a complaint.</li>
                              <li>c. If the complaint is sufficient in form and substance, the disciplining authority shall give due course to the complaint by appointing within ten (10) days from receipt of the complaint an investigator(s) who shall conduct fact-finding investigation or preliminary investigation.</li>
                              <li>d. No action shall be taken on an anonymous complaint, unless the Disciplining Authority decides to adopt the same and file it motu proprio.</li>
                            </ul>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 9. Fact-Finding Investigation or Preliminary Investigation</h5>
                            <p className="topic-content">The investigation process includes:</p>
                            <ul className="topic-content">
                              <li>a. Within five (5) days from receipt of the appointment, the designated investigator(s) shall commence the fact-finding investigation by issuing an Order requiring the person complained of to submit within three (3) days a Counter-Affidavit/Comment under oath.</li>
                              <li>b. Upon receipt of the Counter-Affidavit, the investigator(s) may summon the parties to a conference for clarificatory questions.</li>
                              <li>c. During hearings, the investigator(s) shall maintain minutes of the proceedings.</li>
                              <li>d. After termination of hearings, the investigator(s) shall make an ex parte examination of records and documents.</li>
                              <li>e. Investigation shall commence not later than five (5) days and be terminated within thirty (30) days.</li>
                              <li>f. Within five (5) days from termination, the investigator(s) shall submit the complete records and investigation report.</li>
                              <li>g. If a prima facie case is established, a formal charge shall be issued by the Disciplining Authority.</li>
                            </ul>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 10. Formal Charge</h5>
                            <p className="topic-content">
                              The Formal Charge shall contain a specification of charge(s), a brief statement of material or relevant facts accompanied by certified true copies of documentary evidence, if any, sworn statements covering the testimony of witnesses, if any, a directive to answer under oath the charge(s) in writing in not less than seventy-two (72) hours from receipt thereof, an advice for the respondent to indicate in his answer whether or not he elects a formal investigation of the charge(s) and a notice that he is entitled to be assisted by a counsel of his choice.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 11-14. Answer and Response Procedures</h5>
                            <p className="topic-content">
                              <strong>Section 11:</strong> If the respondent had already submitted his Comment under oath or Counter-Affidavit during the Fact Finding Investigation, he shall be given the opportunity to submit additional evidence.
                            </p>
                            <p className="topic-content">
                              <strong>Section 12:</strong> The Disciplining Authority shall not entertain dilatory requests for clarification, bills of particulars, or motions to suspend proceedings on account of a pending court case in the absence of a temporary restraining order or injunctive writ.
                            </p>
                            <p className="topic-content">
                              <strong>Section 13:</strong> The Answer, which shall be in writing and under oath, shall be specific and shall contain material facts and applicable laws, if any, including documentary evidence, sworn statements covering testimonies of witnesses, if there be any, in support of his defense(s).
                            </p>
                            <p className="topic-content">
                              <strong>Section 14:</strong> If the respondent fails or refuses to file his Answer to the Formal Charge within five (5) days from receipt thereof, he shall be considered to have waived his right thereto and the Formal Investigation may commence.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 15-19. Preventive Suspension</h5>
                            <p className="topic-content">
                              <strong>Section 15:</strong> Upon motion of the complainant or Motu Proprio, the proper Disciplining Authority may issue an Order of Preventive Suspension upon issuance of the Formal Charge immediately thereafter to any subordinate officer or employee under his authority pending an investigation, if the charges involve:
                            </p>
                            <ul className="topic-content">
                              <li>a. Dishonesty</li>
                              <li>b. Oppression</li>
                              <li>c. Grave Misconduct</li>
                              <li>d. Neglect in the Performance of Duty; or</li>
                              <li>e. If there are reasons to believe that the respondent is guilty of charges which would warrant his removal from the service.</li>
                            </ul>
                            <p className="topic-content">
                              <strong>Section 16:</strong> An Order of Preventive Suspension may also be issued to temporarily remove the respondent from the scene of his misfeasance or malfeasance and to preclude the possibility of exerting undue influence or pressure on witnesses.
                            </p>
                            <p className="topic-content">
                              <strong>Section 17:</strong> In lieu of Preventive Suspension, the proper disciplining authority may reassign respondent to other units of the agency during the formal hearings.
                            </p>
                            <p className="topic-content">
                              <strong>Section 18:</strong> When the administrative case is not finally decided within ninety (90) days after the date of Preventive Suspension, the respondent shall be automatically reinstated in the service.
                            </p>
                            <p className="topic-content">
                              <strong>Section 19:</strong> The respondent may file a Motion for Reconsideration with the disciplining authority or may elevate the same to the Civil Service Commission by way of an Appeal within fifteen (15) days from receipt thereof.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 20-22. Formal Investigation Process</h5>
                            <p className="topic-content">
                              <strong>Section 20:</strong> Although the respondent does not request a Formal Investigation, one shall nevertheless be conducted when the allegations of the complaint and the Answer of the respondent, including the supporting documents of both parties, the merits of the case cannot be decided judiciously without conducting such investigation.
                            </p>
                            <p className="topic-content">
                              <strong>Section 21:</strong> Within five (5) days from receipt of respondent's Answer, the Disciplining Authority shall issue an Order creating the Formal Investigating Committee with appropriate composition based on the respondent's position.
                            </p>
                            <p className="topic-content">
                              <strong>Section 22:</strong> The Formal Investigation shall be held not earlier than five (5) days nor later than ten (10) days from receipt of the Order constituting the Formal Investigating Committee. Said investigation shall be finished within thirty (30) days unless extended in meritorious cases.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 23-26. Pre-Hearing Conference</h5>
                            <p className="topic-content">
                              <strong>Section 23:</strong> At the commencement of the Formal Investigation, the Hearing Officer shall conduct a Pre-Hearing Conference for the parties to appear, consider and agree on:
                            </p>
                            <ul className="topic-content">
                              <li>a. Submission of the case for resolution based on position papers/memoranda</li>
                              <li>b. Stipulation of Facts</li>
                              <li>c. Simplification of Issues</li>
                              <li>d. Waiver of Objections to admissibility of evidence</li>
                              <li>e. Limiting the number of witnesses and their names</li>
                              <li>f. Dates of subsequent hearings</li>
                              <li>g. Such other matters as may aid in the prompt and just resolution of the case</li>
                            </ul>
                            <p className="topic-content">
                              <strong>Section 24:</strong> It shall be the duty of the parties and their counsels, if any, to appear at the Pre-Hearing Conference.
                            </p>
                            <p className="topic-content">
                              <strong>Section 25:</strong> Failure of any or both parties to appear at the scheduled Pre-Hearing Conference is not necessarily a cause for the dismissal of the case.
                            </p>
                            <p className="topic-content">
                              <strong>Section 26:</strong> The proceedings in the Pre-Hearing Conference shall be recorded and the Formal Investigating Committee shall issue an Order reciting the matters taken up and agreements made.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 27-32. Investigation Proceedings</h5>
                            <p className="topic-content">
                              <strong>Section 27:</strong> The conduct of the Formal Investigation shall be non-litigious in nature. Subject to the requirements of due process, the technicalities of law, procedure and evidence shall not strictly apply thereto.
                            </p>
                            <p className="topic-content">
                              <strong>Section 28:</strong> The Formal Investigating Committee shall set the case for continuous trial. Failure of parties to appear is not necessarily a cause for dismissal.
                            </p>
                            <p className="topic-content">
                              <strong>Section 29:</strong> In scheduling the hearings, the Committee shall ensure that respondent be given adequate time for the preparation of his defense.
                            </p>
                            <p className="topic-content">
                              <strong>Section 30:</strong> Only affidavits which have been identified by the affiants shall be considered as evidence.
                            </p>
                            <p className="topic-content">
                              <strong>Section 31:</strong> At the start of the hearing, the Formal Investigating Committee shall call the case, ask for the appearances of the parties and proceed with the reception of evidence.
                            </p>
                            <p className="topic-content">
                              <strong>Section 32:</strong> Any counsel appearing before any hearing shall manifest his appearance stating his full name, IBP receipt and exact address where he can be served with notices.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 33-38. Hearing Procedures</h5>
                            <p className="topic-content">
                              <strong>Section 33:</strong> The Order of Hearing shall follow specific procedures for presentation of witnesses, evidence, and cross-examination.
                            </p>
                            <p className="topic-content">
                              <strong>Section 34:</strong> All objections raised during the hearing shall be resolved by the Investigating Committee.
                            </p>
                            <p className="topic-content">
                              <strong>Section 35:</strong> All documentary evidences or exhibits shall be properly marked by letters (A, B, C, etc.) if presented by prosecution and by numbers (1, 2, 3 etc.) if presented by respondent.
                            </p>
                            <p className="topic-content">
                              <strong>Section 36:</strong> The Committee may issue Subpoena Ad Testificandum to compel attendance of witnesses and Subpoena Duces Tecum for production of documents.
                            </p>
                            <p className="topic-content">
                              <strong>Section 37:</strong> Records of the proceedings may be taken in shorthand or stenotype or made through other means of recording.
                            </p>
                            <p className="topic-content">
                              <strong>Section 38:</strong> Any motion, petition, appeal and other pleadings sent by registered mail shall be deemed filed on the date shown by the postmark.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 39-42. Case Effects and Reports</h5>
                            <p className="topic-content">
                              <strong>Section 39:</strong> Pendency of an Administrative Case shall not disqualify respondent for promotion or from claiming maternity/paternity benefits.
                            </p>
                            <p className="topic-content">
                              <strong>Section 40:</strong> No publicity shall be given to any administrative case against a teacher during the pendency of his case.
                            </p>
                            <p className="topic-content">
                              <strong>Section 41:</strong> Within fifteen (15) days after the conclusion of the Formal Investigation, a report containing the material facts, findings and evidence shall be submitted by the Formal Investigation Committee.
                            </p>
                            <p className="topic-content">
                              <strong>Section 42:</strong> The disciplining authority shall render his Decision on the case within thirty (30) days from receipt of the Report of Investigation.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 43-46. Decision Making Authority</h5>
                            <p className="topic-content">
                              <strong>Section 43:</strong> Decision of the Secretary over administrative cases against Presidential Appointees shall be subject to confirmation, modification, or disapproval by the President.
                            </p>
                            <p className="topic-content">
                              <strong>Section 44:</strong> Decision of the Secretary in administrative cases against non-presidential appointees with penalties of suspension not more than thirty (30) days or fine not exceeding thirty days salary shall be final and executory.
                            </p>
                            <p className="topic-content">
                              <strong>Section 45:</strong> Decision of the Regional Director which imposes a penalty of removal shall be subject to confirmation, modification or disapproval by the Secretary of Education.
                            </p>
                            <p className="topic-content">
                              <strong>Section 46:</strong> A decision rendered by the Regional Director with penalties of suspension not more than thirty (30) days or fine not exceeding thirty (30) days' salary shall be final and executory.
                            </p>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 47-57. Appeals and Remedies</h5>
                            <p className="topic-content">
                              <strong>Section 47:</strong> The party adversely affected by the decision may file a Motion for Reconsideration within fifteen (15) days from receipt thereof.
                            </p>
                            <p className="topic-content">
                              <strong>Section 48:</strong> Motion for Reconsideration shall be based on new evidence, unsupported decision, or errors of law or irregularities.
                            </p>
                            <p className="topic-content">
                              <strong>Section 49:</strong> Only one Motion for Reconsideration shall be entertained.
                            </p>
                            <p className="topic-content">
                              <strong>Section 50:</strong> The filing of a Motion for Reconsideration within the reglementary period shall stay the execution of the decision.
                            </p>
                            <p className="topic-content">
                              <strong>Section 51:</strong> Decisions of Regional Directors imposing penalties exceeding thirty (30) days may be appealed to the Secretary of Education within fifteen (15) days.
                            </p>
                            <p className="topic-content">
                              <strong>Section 52:</strong> The appellant shall pay an appeal fee of Three Hundred Pesos (P300.00).
                            </p>
                            <p className="topic-content">
                              <strong>Section 53:</strong> To perfect an appeal, the appellant shall submit notice of appeal, appeal memorandum, proof of service, proof of payment, and certificate of non-forum shopping.
                            </p>
                            <p className="topic-content">
                              <strong>Section 54:</strong> An appeal shall not stop the decision from being executory.
                            </p>
                            <p className="topic-content">
                              <strong>Section 55:</strong> If the case is remanded for violation of due process, the disciplining authority shall finish the investigation within sixty (60) days.
                            </p>
                            <p className="topic-content">
                              <strong>Section 56:</strong> A party may elevate a decision of the Civil Service Commission before the Court of Appeals by way of petition for review.
                            </p>
                            <p className="topic-content">
                              <strong>Section 57:</strong> In meritorious cases, the President may commute or remove administrative penalties upon recommendation of the Secretary of Education.
                            </p>
                          </div>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">Section 58. Classification of Offenses</h4>
                          <p className="topic-content">
                            Administrative offenses with corresponding penalties are classified into grave, less grave or light, depending on their gravity or depravity and effects on the government service.
                          </p>
                          
                          <div className="key-topic">
                            <h5 className="topic-title">A. Grave Offenses with Corresponding Penalties</h5>
                            <ul className="topic-content">
                              <li>1. Dishonesty - 1st offense: Dismissal</li>
                              <li>2. Gross Neglect of Duty - 1st offense: Dismissal</li>
                              <li>3. Grave Misconduct - 1st offense: Dismissal</li>
                              <li>4. Being Notoriously Undesirable - 1st offense: Dismissal</li>
                              <li>5. Conviction of a crime involving moral turpitude - 1st offense: Dismissal</li>
                              <li>6. Falsification of official document - 1st offense: Dismissal</li>
                              <li>7. Physical or mental incapacity due to immoral or vicious habits - 1st offense: Dismissal</li>
                              <li>8. Engaging in partisan political activities - 1st offense: Dismissal</li>
                              <li>9. Receiving fees, gifts or valuable things - 1st offense: Dismissal</li>
                              <li>10. Contracting loans from persons with business relations - 1st offense: Dismissal</li>
                            </ul>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">B. Less Grave Offenses with Corresponding Penalties</h5>
                            <ul className="topic-content">
                              <li>1. Simple Neglect of Duty - 1st offense: Suspension (1 month 1 day to 6 months); 2nd offense: Dismissal</li>
                              <li>2. Simple Misconduct - 1st offense: Suspension (1 month 1 day to 6 months); 2nd offense: Dismissal</li>
                              <li>3. Gross Discourtesy in official duties - 1st offense: Suspension (1 month 1 day to 6 months); 2nd offense: Dismissal</li>
                              <li>4. Violation of Civil Service Law and rules - 1st offense: Suspension (1 month 1 day to 6 months); 2nd offense: Dismissal</li>
                              <li>5. Insubordination - 1st offense: Suspension (1 month 1 day to 6 months); 2nd offense: Dismissal</li>
                            </ul>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">C. Light Offenses with Corresponding Penalties</h5>
                            <ul className="topic-content">
                              <li>1. Discourtesy in official duties - 1st offense: Reprimand; 2nd offense: Suspension (1-30 days); 3rd offense: Dismissal</li>
                              <li>2. Improper solicitation of contributions - 1st offense: Reprimand; 2nd offense: Suspension (1-30 days); 3rd offense: Dismissal</li>
                              <li>3. Violation of office rules and regulations - 1st offense: Reprimand; 2nd offense: Suspension (1-30 days); 3rd offense: Dismissal</li>
                              <li>4. Habitual Tardiness - 1st offense: Reprimand; 2nd offense: Suspension (1-30 days); 3rd offense: Dismissal</li>
                              <li>5. Gambling prohibited by law - 1st offense: Reprimand; 2nd offense: Suspension (1-30 days); 3rd offense: Dismissal</li>
                            </ul>
                          </div>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">Section 59-68. Final Provisions</h4>
                          
                          <div className="key-topic">
                            <h5 className="topic-title">Section 59. Extenuating, Mitigating, Aggravating, or Alternative Circumstances</h5>
                            <p className="topic-content">
                              In the determination of penalties, the following circumstances shall be considered:
                            </p>
                            <ul className="topic-content">
                              <li>a. Physical fitness</li>
                              <li>b. Good faith</li>
                              <li>c. Taking undue advantage of official position</li>
                              <li>d. Taking undue advantage of subordinate</li>
                              <li>e. Undue disclosure of confidential information</li>
                              <li>f. Use of government property in the commission of the offense</li>
                              <li>g. Habituality</li>
                              <li>h. Offense committed during office hours and within office premises</li>
                              <li>i. Employment of fraudulent means</li>
                              <li>j. Length of service in the government</li>
                              <li>k. Education</li>
                              <li>l. Other analogous circumstances</li>
                            </ul>
                          </div>

                          <div className="key-topic">
                            <h5 className="topic-title">Section 60-68. Penalty Implementation and Final Provisions</h5>
                            <p className="topic-content">
                              <strong>Section 60:</strong> Manner of imposition of penalties based on mitigating and aggravating circumstances.
                            </p>
                            <p className="topic-content">
                              <strong>Section 61:</strong> Penalty for the most serious offense when respondent is found guilty of multiple charges.
                            </p>
                            <p className="topic-content">
                              <strong>Section 62:</strong> Duration and effect of administrative penalties including dismissal, transfer, demotion, suspension, fine, and reprimand.
                            </p>
                            <p className="topic-content">
                              <strong>Section 63:</strong> Administrative disabilities/accessories to penalties including cancellation of eligibility, forfeiture of retirement benefits, and disqualification for promotion.
                            </p>
                            <p className="topic-content">
                              <strong>Section 64:</strong> Administrative disabilities inherent in certain penalties.
                            </p>
                            <p className="topic-content">
                              <strong>Section 65:</strong> Effect of exoneration on certain penalties including refund of fines and restoration of positions.
                            </p>
                            <p className="topic-content">
                              <strong>Section 66:</strong> Repealing clause - All DepEd Orders, Memoranda and Circulars inconsistent with these rules are hereby repealed.
                            </p>
                            <p className="topic-content">
                              <strong>Section 67:</strong> Effectivity - These rules shall take effect fifteen (15) days after publication in the Official Gazette.
                            </p>
                            <p className="topic-content">
                              <strong>Section 68:</strong> Filing with the UP Law Center - Three certified copies of these rules shall be filed with the University of the Philippines Law Center on the date of publication.
                            </p>
                            <p className="topic-content">
                              <strong>Date and Place:</strong> Pasig City, December 4, 2006.
                            </p>
                          </div>
                        </div>

                        {/* Activity 1: Case Analysis */}
                        <div className="required-task-section">
                          <h4 className="task-title">Activity 1: Case Analysis</h4>
                          <p className="task-description">
                            <strong>Objective:</strong> Analyze a hypothetical administrative case and identify the appropriate procedures and rules to address it.
                          </p>
                          <div className="key-topic">
                            <h5 className="topic-title">Instructions</h5>
                            <ol className="topic-content">
                              <li>Read the following hypothetical scenario and answer the three (3) item reflective questions:</li>
                            </ol>
                            <div style={{ padding: '16px', backgroundColor: '#f8f9fa', borderLeft: '4px solid #0066cc', margin: '16px 0' }}>
                              <p className="topic-content" style={{ fontStyle: 'italic' }}>
                                "A non-teaching personnel is accused of habitual tardiness and neglect of duty. An administrative complaint has been filed against him. As an individual, review the Rules of Procedure and determine the steps that should be followed from the filing of the complaint to the decision-making process."
                              </p>
                            </div>
                          </div>
                          
                          <div className="open-question-section">
                            <div className="question-item">
                              <label className="question-label">
                                1. How does following the proper procedures in handling administrative complaints ensure fairness and due process for the accused non-teaching personnel?
                              </label>
                              <textarea className="question-input" rows={12} placeholder="Write your answer here..."></textarea>
                            </div>
                            
                            <div className="question-item">
                              <label className="question-label">
                                2. In what ways can adherence to the Rules of Procedure help prevent abuses of authority and promote transparency within the disciplinary process?
                              </label>
                              <textarea className="question-input" rows={14} placeholder="Write your answer here..."></textarea>
                            </div>
                            
                            <div className="question-item">
                              <label className="question-label">
                                3. As an individual responsible for implementing these procedures, how can you ensure that the rights of both the complainant and the respondent are protected throughout the investigation and decision-making stages?
                              </label>
                              <textarea className="question-input" rows={18} placeholder="Write your answer here..."></textarea>
                            </div>
                          </div>
                        </div>

                        {/* Activity 2: Personal Reflection and Commitment */}
                        <div className="required-task-section">
                          <h4 className="task-title">Activity 2: Personal Reflection and Commitment</h4>
                          <p className="task-description">
                            <strong>Objective:</strong> Reflect on the importance of adhering to due process and ethical conduct in administrative cases.
                          </p>
                          <div className="key-topic">
                            <h5 className="topic-title">Instructions</h5>
                            <ol className="topic-content">
                              <li>Write a short essay (200-300 words) on the importance of following the proper procedures in administrative cases.</li>
                              <li>Include reflections on how these rules promote fairness, transparency, and accountability within the Department of Education.</li>
                              <li>Conclude with a personal commitment statement on how you will uphold integrity and follow procedures in your own administrative responsibilities.</li>
                            </ol>
                            <p className="topic-content"><strong>Outcome:</strong> Reinforces the value of procedural fairness and personal integrity.</p>
                          </div>
                          
                          <div className="open-question-section">
                            <div className="question-item">
                              <label className="question-label">
                                1. Write a short essay (200-300 words) on the importance of following the proper procedures in administrative cases.
                              </label>
                              <textarea className="question-input" rows={12} placeholder="Write your essay here (200-300 words)..."></textarea>
                            </div>
                            
                            <div className="question-item">
                              <label className="question-label">
                                2. Include reflections on how these rules promote fairness, transparency, and accountability within the Department of Education.
                              </label>
                              <textarea className="question-input" rows={20} placeholder="Write your reflections here..."></textarea>
                            </div>
                            
                            <div className="question-item">
                              <label className="question-label">
                                3. Conclude with a personal commitment statement on how you will uphold integrity and follow procedures in your own administrative responsibilities.
                              </label>
                              <textarea className="question-input" rows={18} placeholder="Write your personal commitment statement here..."></textarea>
                            </div>
                          </div>
                        </div>

                        {/* Activity 3: Self-Assessment Checklist */}
                        <div className="required-task-section">
                          <h4 className="task-title">Activity 3: Self-Assessment Checklist on Disciplinary Procedures</h4>
                          <p className="task-description">
                            <strong>Objective:</strong> Self-evaluate knowledge and readiness to handle administrative disciplinary cases.
                          </p>
                          <div className="key-topic">
                            <h5 className="topic-title">Instructions</h5>
                            <ol className="topic-content">
                              <li>Using the revised rules, create a checklist of key steps and considerations in processing administrative cases (e.g., complaint filing, investigation, formal charge, hearing procedures, decision-making, remedies).</li>
                              <li>Review the checklist and rate your confidence level (e.g., beginner, intermediate, advanced) for each step.</li>
                              <li>Identify areas where you need further understanding or improvement.</li>
                              <li>Set specific goals for learning more about those areas (e.g., attend a training, review specific rules).</li>
                            </ol>
                            <p className="topic-content"><strong>Outcome:</strong> Self-awareness of knowledge gaps and proactive planning for professional development.</p>
                          </div>
                          
                          <div className="open-question-section">
                            <div className="question-item">
                              <label className="question-label">
                                Create your checklist of key steps and considerations in processing administrative cases, rate your confidence level for each step, identify areas for improvement, and set specific learning goals:
                              </label>
                              <textarea className="question-input" rows={20} placeholder="Create your self-assessment checklist here. Include key steps, your confidence rating (beginner/intermediate/advanced) for each, areas needing improvement, and specific learning goals..."></textarea>
                            </div>
                          </div>
                        </div>

                        
                      </div>
                    </div>
                  </div>
                  )}
                 

                  <div className="resources-list">
                    {courseData.resources.map((resource: any, index: number) => (
                      <div key={index} className="resource-item">
                        <div className="resource-icon">
                          {resource.type === 'PDF' && '📄'}
                          {resource.type === 'Video' && '🎥'}
                          {resource.type === 'Template' && '📋'}
                          {resource.type === 'Guide' && '📖'}
                        </div>
                        <div className="resource-info">
                          <h4 className="resource-name">{resource.name}</h4>
                          <span className="resource-type">{resource.type}</span>
                        </div>
                        <div className="resource-size">
                          {resource.size}
                        </div>
                        <button className="download-button">
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          
        </div>
      </main>
    </div>
  )
}

export default CourseDetails
