import React, { useState } from 'react';
import '../styles/LandingPage.css'; // Assuming shared styles
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [isDoctorLogin, setIsDoctorLogin] = useState(true); // true for Doctor Login, false for Patient Login
  const [doctorID, setDoctorID] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMessage(''); // Clear previous errors

    if (isDoctorLogin) {
      const doctors = JSON.parse(localStorage.getItem('doctors')) || [];
      const doctor = doctors.find(d => d.doctorID === doctorID && d.password === password);

      if (doctor) {
        alert('Doctor login successful!');
        navigate('/dashboard'); // Redirect to dummy dashboard
      } else {
        setErrorMessage('Invalid Doctor ID or Password.');
      }
    } else {
      const patients = JSON.parse(localStorage.getItem('patients')) || [];
      const patient = patients.find(p => p.email === email && p.password === password);

      if (patient) {
        alert('Patient login successful!');
        navigate('/dashboard'); // Redirect to dummy dashboard
      } else {
        setErrorMessage('Invalid Email ID or Password.');
      }
    }
  };

  return (
    <div className="landing-page-container">
      <div className="auth-form-container">
        <h2>Login</h2>
        <div className="login-tabs">
          <button
            className={isDoctorLogin ? 'active' : ''}
            onClick={() => setIsDoctorLogin(true)}
          >
            Doctor Login
          </button>
          <button
            className={!isDoctorLogin ? 'active' : ''}
            onClick={() => setIsDoctorLogin(false)}
          >
            Patient Login
          </button>
        </div>

        <form onSubmit={handleLogin}>
          {isDoctorLogin ? (
            <div className="form-group">
              <label>Doctor ID:</label>
              <input
                type="text"
                value={doctorID}
                onChange={(e) => setDoctorID(e.target.value)}
                required
              />
            </div>
          ) : (
            <div className="form-group">
              <label>Email ID:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          )}
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;


