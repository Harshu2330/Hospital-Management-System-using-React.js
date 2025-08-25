import React, { useState } from 'react';
import '../styles/LandingPage.css'; // Assuming you want to reuse some styles from LandingPage.css
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(''); // 'doctor' or 'patient'
  const [specialization, setSpecialization] = useState('');
  const [doctorID, setDoctorID] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [hospitalID, setHospitalID] = useState('');
  const [hospitalAddress, setHospitalAddress] = useState('');
  const [doctorContact, setDoctorContact] = useState('');
  const [hospitalContact, setHospitalContact] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [certificationNumber, setCertificationNumber] = useState('');
  const [verificationDocument, setVerificationDocument] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = {
      name,
      email,
      password,
      role,
    };

    if (role === 'doctor') {
      userData.specialization = specialization;
      userData.doctorID = doctorID;
      userData.hospitalName = hospitalName;
      userData.hospitalID = hospitalID;
      userData.hospitalAddress = hospitalAddress;
      userData.doctorContact = doctorContact;
      userData.hospitalContact = hospitalContact;
      userData.yearsOfExperience = yearsOfExperience;
      userData.certificationNumber = certificationNumber;
      // For verificationDocument, you would typically upload it to a server.
      // For this simulation, we'll just note its presence.
      userData.hasVerificationDocument = verificationDocument ? true : false;

      // Store doctor data in local storage
      let doctors = JSON.parse(localStorage.getItem('doctors')) || [];
      doctors.push(userData);
      localStorage.setItem('doctors', JSON.stringify(doctors));
      alert('Doctor signup successful! Please log in with your Doctor ID and password.');
    } else if (role === 'patient') {
      let patients = JSON.parse(localStorage.getItem('patients')) || [];
      patients.push(userData);
      localStorage.setItem('patients', JSON.stringify(patients));
      alert('Patient signup successful! You will be redirected to the login page.');
      // Redirect to login page
      // For now, we'll just log it. In a real app, use react-router-dom's useHistory hook.
      navigate('/login');
    }

    console.log(userData);
  };

  return (
    <div className="landing-page-container">
      <div className="auth-form-container">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Email ID:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Role Selection:</label>
            <div>
              <label>
                <input
                  type="radio"
                  value="doctor"
                  checked={role === 'doctor'}
                  onChange={(e) => setRole(e.target.value)}
                />
                Doctor
              </label>
              <label>
                <input
                  type="radio"
                  value="patient"
                  checked={role === 'patient'}
                  onChange={(e) => setRole(e.target.value)}
                />
                Patient
              </label>
            </div>
          </div>

          {role === 'doctor' && (
            <>
              <div className="form-group">
                <label>Occupation / Specialization:</label>
                <input
                  type="text"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Doctor ID:</label>
                <input
                  type="text"
                  value={doctorID}
                  onChange={(e) => setDoctorID(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Hospital Name:</label>
                <input
                  type="text"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Hospital ID:</label>
                <input
                  type="text"
                  value={hospitalID}
                  onChange={(e) => setHospitalID(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Hospital Address:</label>
                <input
                  type="text"
                  value={hospitalAddress}
                  onChange={(e) => setHospitalAddress(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Doctor Contact No.:</label>
                <input
                  type="tel"
                  value={doctorContact}
                  onChange={(e) => setDoctorContact(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Hospital Contact No.:</label>
                <input
                  type="tel"
                  value={hospitalContact}
                  onChange={(e) => setHospitalContact(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Years of Experience:</label>
                <input
                  type="number"
                  value={yearsOfExperience}
                  onChange={(e) => setYearsOfExperience(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Certification / Registration Number:</label>
                <input
                  type="text"
                  value={certificationNumber}
                  onChange={(e) => setCertificationNumber(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Upload Verification Document (Optional):</label>
                <input
                  type="file"
                  onChange={(e) => setVerificationDocument(e.target.files[0])}
                />
              </div>
            </>
          )}

          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
