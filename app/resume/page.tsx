'use client'

import type { ReactNode } from 'react'

const NAVY = '#0f2c59'

export default function ResumePage() {
  return (
    <div className="resume-page" style={{ background: '#fff', minHeight: '100vh', padding: '0', margin: '0' }}>
      {/* Print-friendly resume container */}
      <div
        className="resume-container"
        style={{
          maxWidth: '816px',
          margin: '0 auto',
          padding: '44px 54px',
          fontFamily: 'Arial, Helvetica, sans-serif',
          color: '#1a1a1a',
          lineHeight: 1.42,
          fontSize: '12.5px',
        }}
      >
        {/* Header */}
        <div className="resume-header" style={{ textAlign: 'center', marginBottom: '18px' }}>
          <h1
            className="resume-name"
            style={{
              fontSize: '28px',
              fontWeight: 700,
              color: NAVY,
              margin: '0 0 3px 0',
              letterSpacing: '0.2px',
            }}
          >
            Akshitha Namaji
          </h1>
          <p style={{ fontSize: '13.5px', fontWeight: 700, color: '#2b2b2b', margin: '0 0 6px 0' }}>
            Full-Stack Developer | AI/ML Engineer
          </p>
          <p style={{ fontSize: '11.5px', color: '#555', margin: 0 }}>
            Hyderabad, India | +91 93817 97245 |{' '}
            <a href="mailto:akshithanamaji19@gmail.com" style={{ color: '#555', textDecoration: 'none' }}>
              akshithanamaji19@gmail.com
            </a>{' '}
            |{' '}
            <a
              href="https://www.linkedin.com/in/akshitha-namaji-532014330/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#555', textDecoration: 'none' }}
            >
              linkedin.com/in/akshitha-namaji
            </a>
          </p>
        </div>

        {/* PROFESSIONAL SUMMARY */}
        <Section title="PROFESSIONAL SUMMARY" />
        <p style={{ margin: '0', textAlign: 'left', color: '#222' }}>
          Full-stack developer specialising in AI-powered web platforms — React and Next.js frontends on Python,
          Flask, and MongoDB backends, integrated with speech, NLP, and LLM services. Built and deployed end-to-end
          products including a multilingual voice interface for government forms and an e-commerce platform with live
          Razorpay payments. Organised AI/ML workshops for 200+ students and led a 2-day national tech fest.
          Final-year B.Tech (AI/ML, CGPA 7.98/10) seeking a full-time software or AI engineering role.
        </p>

        {/* TECHNICAL SKILLS */}
        <Section title="TECHNICAL SKILLS" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', color: '#222' }}>
          <p style={{ margin: 0 }}>
            <strong>Languages:</strong> Python, Java, JavaScript
          </p>
          <p style={{ margin: 0 }}>
            <strong>Frontend:</strong> React.js, Next.js, HTML5, CSS3, Responsive UI Development
          </p>
          <p style={{ margin: 0 }}>
            <strong>Backend &amp; APIs:</strong> Flask, Node.js, REST APIs, Socket.IO, Streamlit
          </p>
          <p style={{ margin: 0 }}>
            <strong>AI &amp; Machine Learning:</strong> NLP, Speech-to-Text, LLM Integration, Groq API, scikit-learn
          </p>
          <p style={{ margin: 0 }}>
            <strong>Databases:</strong> MongoDB
          </p>
          <p style={{ margin: 0 }}>
            <strong>Tools &amp; Deployment:</strong> Git, GitHub, VS Code, Render
          </p>
        </div>

        {/* SOFT SKILLS */}
        <Section title="SOFT SKILLS" />
        <p style={{ margin: 0, color: '#222' }}>
          Team Leadership &middot; Event Planning &amp; Coordination &middot; Public Speaking &middot; Workshop
          Facilitation &middot; Collaboration &middot; Problem Solving &middot; Time Management &middot; Adaptability
        </p>

        {/* PROJECTS */}
        <Section title="PROJECTS" />

        <EntryItem title="Vaani AI: Multilingual Government Form Assistant" date="2026">
          <li>
            AI web platform that lets users fill government forms by voice in multiple Indian languages, removing the
            literacy barrier for first-time applicants.
          </li>
          <li>
            Speech-to-text pipeline with NLP field extraction, validation, and QR-based form retrieval on a React
            frontend and Python backend.
          </li>
        </EntryItem>

        <EntryItem title="Tribal Mart: Artisan E-Commerce Platform" date="Aug 2025 – Oct 2025">
          <li>
            Full-stack marketplace with seller uploads, cart, checkout, and real-time order tracking, giving tribal
            artisans a direct digital sales channel.
          </li>
          <li>
            Integrated the Razorpay payment gateway for live transactions and handled order-state updates end to end.
          </li>
        </EntryItem>

        <EntryItem title="Scene Weaver: AI Collaborative Scriptwriting Platform" date="Jan 2025 – Mar 2025">
          <li>
            LLM-powered scriptwriting workspace that merges multiple writer drafts into cohesive scenes in a shared
            collaborative environment.
          </li>
          <li>
            Engineered prompt workflows that refine dialogue, harmonise tone across contributors, and fold in
            editorial feedback.
          </li>
        </EntryItem>

        {/* EXPERIENCE */}
        <Section title="EXPERIENCE" />

        <EntryItem title="AI GTM Engineer · Eigenh | Remote, Internship" date="Jul 2026 – Sep 2026">
          <li>
            Research and compile target prospect data, qualifying contacts that match the company&apos;s ideal
            customer profile.
          </li>
          <li>
            Run email outreach to those prospects and schedule meetings, managing follow-ups through to the first
            conversation.
          </li>
        </EntryItem>

        <EntryItem
          title="Data Science and Machine Learning · Upskill Campus | Internship (3 months)"
          date="Apr 2026 – Jun 2026"
        >
          <li>
            Completed a Data Science and Machine Learning internship, gaining hands-on experience in data analysis
            and machine learning concepts.
          </li>
          <li>
            Applied these concepts to real-world problem-solving, strengthening technical skills and understanding of
            AI and data science.
          </li>
        </EntryItem>

        {/* EDUCATION */}
        <Section title="EDUCATION" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div>
            <div className="resume-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
              <p style={{ fontWeight: 700, margin: 0, color: '#111' }}>
                B.Tech in Computer Science Engineering (AI/ML) — KG Reddy College of Engineering and Technology
              </p>
              <span style={{ fontStyle: 'italic', color: '#444', whiteSpace: 'nowrap', fontSize: '12px' }}>
                2023 – 2027
              </span>
            </div>
            <p style={{ margin: '1px 0 0 12px', color: '#222' }}>CGPA: 7.98/10</p>
          </div>

          <div className="resume-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
            <p style={{ fontWeight: 700, margin: 0, color: '#111' }}>
              Intermediate (MPC) — Sri Sai Co-op Junior College
            </p>
            <span style={{ fontStyle: 'italic', color: '#444', whiteSpace: 'nowrap', fontSize: '12px' }}>96%</span>
          </div>

          <div className="resume-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
            <p style={{ fontWeight: 700, margin: 0, color: '#111' }}>
              SSC — Little Star High School
            </p>
            <span style={{ fontStyle: 'italic', color: '#444', whiteSpace: 'nowrap', fontSize: '12px' }}>100%</span>
          </div>
        </div>

        {/* CERTIFICATIONS & ACHIEVEMENTS */}
        <Section title="CERTIFICATIONS & ACHIEVEMENTS" />
        <ul style={{ margin: '0', paddingLeft: '20px', color: '#222' }}>
          <li style={{ marginBottom: '3px' }}>
            Job Simulations (Forage) — AWS Solutions Architecture, Walmart Software Engineering | SAP Analytics Cloud
            — Data Models &amp; Transformation | R Programming — Simplilearn | Ignite Venture Milestone — Wadhwani
            Foundation
          </li>
          <li>
            Hackathons — represented KGRCET at AI Hackdays (Swecha), Hackstorm, SAP Innovation Marathon, and GenAI
            Hackathon (Forage).
          </li>
        </ul>
      </div>
    </div>
  )
}

/* ── Reusable section heading ── */
function Section({ title }: { title: string }) {
  return (
    <div style={{ marginTop: '16px', marginBottom: '7px' }}>
      <h2
        style={{
          fontSize: '12.5px',
          fontWeight: 700,
          color: NAVY,
          textTransform: 'uppercase',
          letterSpacing: '0.4px',
          margin: 0,
          borderBottom: `1.5px solid ${NAVY}`,
          paddingBottom: '3px',
        }}
      >
        {title}
      </h2>
    </div>
  )
}

/* ── Reusable project / experience entry ── */
function EntryItem({
  title,
  date,
  children,
}: {
  title: string
  date: string
  children: ReactNode
}) {
  return (
      <div className="resume-entry" style={{ marginBottom: '9px' }}>
        <div className="resume-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
        <p style={{ fontWeight: 700, margin: 0, fontSize: '12.5px', color: '#111' }}>{title}</p>
        <span className="resume-date" style={{ fontStyle: 'italic', fontSize: '12px', color: '#444', whiteSpace: 'nowrap' }}>{date}</span>
      </div>
      <ul style={{ margin: '3px 0 0 0', paddingLeft: '20px', color: '#222' }}>{children}</ul>
    </div>
  )
}
