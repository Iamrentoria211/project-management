import { useState } from 'react'
import {
  Circle,
  Square,
  Triangle,
  Hexagon,
  Search,
  Bell,
  User,
  Lock,
  Mail,
  Plus,
  ArrowRight
} from 'lucide-react'
import './App.css'

function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      onLogin()
    }
  }

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-icon large"></div>
          <h1>Welcome Back</h1>
          <p>Please enter your details to sign in</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <button type="button" className="text-btn small">Forgot Password?</button>
          </div>
          <button type="submit" className="login-btn">Sign In</button>
        </form>
        <div className="login-footer">
          <p>Don't have an account? <button className="text-btn small">Create Account</button></p>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [activeTab, setActiveTab] = useState('home')

  // Minimalist icons using geometric primitives
  const navItems = [
    { id: 'home', icon: Circle, label: 'Overview' },
    { id: 'projects', icon: Square, label: 'Projects' },
    { id: 'stats', icon: Triangle, label: 'Insights' },
    { id: 'settings', icon: Hexagon, label: 'Settings' },
  ]

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="app-container">
      <aside className="minimal-sidebar">
        <div className="brand">
          <div className="brand-dot"></div>
        </div>

        <nav className="minimal-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`minimal-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              title={item.label}
            >
              <item.icon size={20} strokeWidth={1.5} />
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="minimal-profile">
          <div className="minimal-avatar">
            <User size={18} strokeWidth={1.5} />
          </div>
        </div>
      </aside>

      <main className="minimal-main">
        <header className="minimal-header">
          <div className="search-minimal">
            <Search size={16} strokeWidth={1.5} />
            <input type="text" placeholder="Search..." />
          </div>
          <div className="header-actions-minimal">
            <button className="action-dot">
              <Bell size={18} strokeWidth={1.5} />
            </button>
            <button className="create-btn-minimal">
              <Plus size={18} />
              <span>New</span>
            </button>
          </div>
        </header>

        <section className="minimal-home">
          <div className="hero-section">
            <span className="date-tag">Thursday, 19 March</span>
            <h1>Good afternoon, John.</h1>
            <p>You have 3 tasks to complete today.</p>
          </div>

          <div className="grid-container">
            <div className="wide-card-minimal">
              <div className="card-top">
                <h2>Recent Work</h2>
                <button className="view-all">View all <ArrowRight size={14} /></button>
              </div>
              <div className="work-list">
                {[
                  { name: 'Architecture Design', tag: 'High Priority', time: '2h ago' },
                  { name: 'User Interface Kit', tag: 'In Progress', time: '5h ago' },
                  { name: 'Marketing Assets', tag: 'Draft', time: '1d ago' },
                ].map((work, i) => (
                  <div key={i} className="work-item-minimal">
                    <div className="work-info-minimal">
                      <div className="work-icon-small"></div>
                      <div className="work-details">
                        <h3>{work.name}</h3>
                        <span>{work.time}</span>
                      </div>
                    </div>
                    <span className="work-tag-minimal">{work.tag}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="side-cards-minimal">
              <div className="small-card-minimal blue">
                <h3>Productivity</h3>
                <div className="card-value">84%</div>
              </div>
              <div className="small-card-minimal purple">
                <h3>Active Tasks</h3>
                <div className="card-value">12</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
