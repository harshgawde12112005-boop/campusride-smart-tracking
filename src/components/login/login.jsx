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
import { setAuthToken } from '../../utils/apiClient';
import './login.css';

export function Login({ onLoginSuccess }) {
  const [role, setRole] = useState('student');
  const [authMode, setAuthMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('CSE - 2nd Year');
  const [email, setEmail] = useState('harsh_gawde@cdgi.edu.in');
  const [password, setPassword] = useState('student123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [authError, setAuthError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setAuthError('');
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

  const buildLocalProfile = (targetRole, customEmail) => {
    const cleanEmail = String(customEmail || '').trim();
    if (targetRole === 'admin') {
      return {
        name: cleanEmail && cleanEmail !== 'admin@cdgi.edu.in' ? cleanEmail.split('@')[0] : 'CDGI Administrator',
        email: cleanEmail || 'admin@cdgi.edu.in',
        role: 'admin',
        department: 'CDGI Fleet Control',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
      };
    }
    if (targetRole === 'driver') {
      return {
        name: cleanEmail && cleanEmail !== 'driver@cdgi.edu.in' ? cleanEmail.split('@')[0] : 'MR. SUMIT',
        email: cleanEmail || 'driver@cdgi.edu.in',
        role: 'driver',
        busNumber: 'Bus #1',
        route: 'Route 1',
        phone: '+91 9826014120',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
      };
    }
    return {
      name: cleanEmail && cleanEmail !== 'harsh_gawde@cdgi.edu.in' ? cleanEmail.split('@')[0] : 'Harsh Gawde',
      email: cleanEmail || 'harsh_gawde@cdgi.edu.in',
      role: 'student',
      branch: 'AI & DS',
      year: '3rd Year',
      preferredStop: 'CDGI Main Gate',
      avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
    };
  };

  const handleQuickLogin = async (targetRole) => {
    const fallbackProfile = buildLocalProfile(targetRole);
    const defaultPassword = targetRole === 'admin' ? 'admin123' : targetRole === 'driver' ? 'driver123' : 'student123';
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: fallbackProfile.email,
          password: defaultPassword,
          role: targetRole
        })
      });
      if (response.ok) {
        const data = await response.json();
        if (data?.token) setAuthToken(data.token);
        if (data?.user && onLoginSuccess) {
          onLoginSuccess(data.user);
          return;
        }
      }
    } catch {
      setAuthToken('');
    }
    if (onLoginSuccess) {
      onLoginSuccess(fallbackProfile);
    }
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setAuthError('');
    if (!email.trim() || !password.trim()) {
      setAuthError('Please enter your college email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const bodyPayload = authMode === 'register'
        ? { name: fullName, email, password, department }
        : { email, password, role };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload)
      });

      if (response.ok) {
        const data = await response.json();
        if (data?.token) setAuthToken(data.token);
        if (data?.user && onLoginSuccess) {
          onLoginSuccess(data.user);
          return;
        }
      }

      if (response.status >= 400 && response.status < 500) {
        const errData = await response.json().catch(() => null);
        setAuthError(errData?.message || 'Invalid credentials.');
        return;
      }

      if (onLoginSuccess) {
        onLoginSuccess(buildLocalProfile(authMode === 'register' ? 'student' : role, email));
      }
    } catch {
      if (onLoginSuccess) {
        onLoginSuccess(buildLocalProfile(authMode === 'register' ? 'student' : role, email));
      }
    } finally {
      setIsSubmitting(false);
    }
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
            <h2>{authMode === 'register' ? 'Create Student Account' : 'Welcome Back!'}</h2>
            <p>
              {authMode === 'register'
                ? 'Register your CDGI student transit pass in one step.'
                : 'Sign in to access your college transit portal and live schedules.'}
            </p>
          </div>

          {authMode === 'login' && (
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
          )}

          <form onSubmit={handleSubmit} className="simple-auth-form">
            {authMode === 'register' && (
              <>
                <div className="input-group">
                  <label>Full Name</label>
                  <div className="input-field-wrap">
                    <User size={16} className="field-icon" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rohan Verma"
                      required
                    />
                  </div>
                </div>
                <div className="input-group">
                  <label>Department & Year</label>
                  <div className="input-field-wrap">
                    <GraduationCap size={16} className="field-icon" />
                    <input
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="CSE - 2nd Year"
                    />
                  </div>
                </div>
              </>
            )}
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

            {authError && (
              <p style={{ color: '#dc2626', fontSize: '12.5px', fontWeight: 600, margin: '4px 0 8px' }}>
                {authError}
              </p>
            )}

            <button type="submit" className="btn-signin-primary" disabled={isSubmitting}>
              <span>
                {isSubmitting
                  ? 'Please wait...'
                  : authMode === 'register'
                    ? 'Register Student Account'
                    : `Sign In as ${role === 'admin' ? 'Administrator' : role === 'driver' ? 'Driver Pilot' : 'Student'}`}
              </span>
              <ArrowRight size={16} />
            </button>

            <div style={{ textAlign: 'center', marginTop: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  setAuthError('');
                  if (authMode === 'login') {
                    setAuthMode('register');
                    setEmail('');
                    setPassword('');
                  } else {
                    setAuthMode('login');
                    handleRoleChange(role);
                  }
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#005A50',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                {authMode === 'login' ? 'New Student? Create Transit Account' : 'Already registered? Back to Sign In'}
              </button>
            </div>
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
