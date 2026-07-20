import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('candidate')

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Enterprise Job Applier Engine</h1>
      <div className="card">
        <button onClick={() => setActiveTab('candidate')}>
          Candidate Dashboard
        </button>
        <button onClick={() => setActiveTab('admin')}>
          Admin Dashboard
        </button>

        <div style={{ marginTop: '20px' }}>
          {activeTab === 'candidate' ? (
            <div>
              <h2>Candidate Dashboard</h2>
              <p>Profile completion, job feed, tailored resume previews, manual action queue.</p>
            </div>
          ) : (
            <div>
              <h2>Admin Dashboard</h2>
              <p>Connector health, queue depths, failure reasons, tenant activity.</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default App
