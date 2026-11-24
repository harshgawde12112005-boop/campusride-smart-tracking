import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  GraduationCap, 
  Bus
} from 'lucide-react';
import { CampusRideLogo } from '../common/BrandLogos';
import './Login.css';

export function Login({ onLoginSuccess }) {
  const [role, setRole] = useState('student'); // 'student' | 'admin' | 'driver'
  const [email, setEmail] = useState('harsh_gawde@cdgi.edu.in');
  const [password, setPassword] = useState('student123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    if (newRole === 'admin') {
      setEmail('admin@cdgi.edu.in');
      setPassword('admin123');
    } else if (newRole === 'driver') {
      setEmail('driver@cdgi.edu.in');
      setPassword('driver123');
    } else {
      setEmail('harsh_gawde@cdgi.edu.in');
      setPassword('student123');
    }
  };

  const handleQuickLogin = (targetRole) => {
    let profile;
    if (targetRole === 'admin') {
      profile = {
        name: 'CDGI Administrator',
        email: 'admin@cdgi.edu.in',
        role: 'admin',
        department: 'CDGI Fleet Control',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
      };
    } else if (targetRole === 'driver') {
      profile = {
        name: 'MR. SUMIT',
        email: 'driver@cdgi.edu.in',
        role: 'driver',
        busNumber: 'Bus #1',
        route: 'Route 1',
        phone: '+91 9826014120',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
      };
    } else {
      profile = {
        name: 'Harsh Gawde',
        email: 'harsh_gawde@cdgi.edu.in',
        role: 'student',
        branch: 'AI & DS',
        year: '3rd Year',
        preferredStop: 'CDGI Main Gate',
        avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
      };
    }

    if (onLoginSuccess) {
      onLoginSuccess(profile);
    }
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    handleQuickLogin(role);
  };

  return (
    <div className="simple-login-page">
      <div className="login-card-container">
        {/* Left Side: Campus Visual */}
        <div className="login-visual-panel">
          <img 
            src="/assets/cdgi-gate-cleaned.jpg" 
            alt="CDGI Campus Main Gate" 
            className="visual-campus-img"
            onError={(e) => { e.target.src = "/assets/cdgi-illustration.png"; }}
          />
          <div className="visual-overlay">
            <span className="visual-tag">📍 Khandwa Road, Indore</span>
            <h3>Chameli Devi Group of Institutions</h3>
            <p>Smart Transit & Real-Time Campus Fleet Tracking</p>
          </div>
        </div>

        {/* Right Side: Simple Clean Login Form */}
        <div className="login-form-panel">
          <div className="form-brand-row">
            <CampusRideLogo size="normal" showSubtitle={true} />
          </div>

          <div className="form-intro">
            <h2>Welcome Back!</h2>
            <p>Sign in to access your college transit portal and live schedules.</p>
          </div>

          {/* Role Pill Switcher */}
          <div className="role-segmented-control">
            <button
              type="button"
              className={`role-tab ${role === 'student' ? 'active' : ''}`}
              onClick={() => handleRoleChange('student')}
            >
              <GraduationCap size={15} />
              <span>Student / Faculty</span>
            </button>

            <button
              type="button"
              className={`role-tab ${role === 'admin' ? 'active' : ''}`}
              onClick={() => handleRoleChange('admin')}
            >
              <ShieldCheck size={15} />
              <span>Admin</span>
            </button>

            <button
              type="button"
              className={`role-tab ${role === 'driver' ? 'active' : ''}`}
              onClick={() => handleRoleChange('driver')}
            >
              <Bus size={15} />
              <span>Driver</span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="simple-auth-form">
            <div className="input-group">
              <label>College ID or Email</label>
              <div className="input-field-wrap">
                <User size={16} className="field-icon" />
                <input 
                  type="text" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. harsh_gawde@cdgi.edu.in"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-field-wrap">
                <Lock size={16} className="field-icon" />
                <input 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <button 
                  type="button" 
                  className="eye-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="form-options-row">
              <label className="checkbox-wrap">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <span className="forgot-link">Official CDGI Transit Portal</span>
            </div>

            <button type="submit" className="btn-signin-primary">
              <span>Sign In as {role === 'admin' ? 'Administrator' : role === 'driver' ? 'Driver Pilot' : 'Student'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Quick 1-Click Demo Buttons */}
          <div className="quick-demo-login-box">
            <span className="demo-hint-label">Instant 1-Click Launch:</span>
            <div className="demo-btn-row">
              <button 
                type="button" 
                className="demo-pill student"
                onClick={() => handleQuickLogin('student')}
              >
                🎓 Harsh (Student)
              </button>
              <button 
                type="button" 
                className="demo-pill admin"
                onClick={() => handleQuickLogin('admin')}
              >
                🛡️ CDGI Admin
              </button>
              <button 
                type="button" 
                className="demo-pill driver"
                onClick={() => handleQuickLogin('driver')}
              >
                🚌 Mr. Sumit (Driver)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
