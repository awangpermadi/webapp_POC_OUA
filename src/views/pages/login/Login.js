import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import logo from 'src/assets/images/digiserve-logo-black-new.png'
import { cilLockLocked, cilUser } from '@coreui/icons'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const validUsers = [
    { username: 'admin', password: 'admin123' },
    { username: 'user', password: 'user123' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validasi sederhana
    if (!username || !password) {
      setError('Username dan password harus diisi!')
      return
    }

    if (password.length < 6) {
      setError('Password minimal 6 karakter')
      return
    }

    const user = validUsers.find((u) => u.username === username && u.password === password)

    if (user) {
      // Simpan data login (simulasi)
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('username', username)

      setError('')
      alert(`Login berhasil! Welcome ${username}`)

      // Redirect ke homepage
      navigate('/Home')
    } else {
      setError('Username atau password salah')
    }

    // Reset form
    setUsername('')
    setPassword('')
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleSubmit}>
                    <h1>Login</h1>
                    <p className="text-body-secondary">Sign In to your account</p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        type="Text"
                        placeholder="Username"
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol xs={6}>
                        <CButton type="submit" color="primary" className="px-4">
                          Login
                        </CButton>
                        {/* <Link to="/dasboard">
                          
                        </Link> */}
                      </CCol>
                      {error && (
                        <p className="error" style={{ color: 'red' }}>
                          {error}
                        </p>
                      )}
                      <CCol xs={6} className="text-right">
                        <CButton color="link" className="px-0">
                          Forgot password?
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div>
                    <img src={logo} alt="Logo" style={{ width: '95%' }} />
                    <h2 style={{ paddingTop: '50px' }}>Application POC Oracle Unified Assurance</h2>
                    {/* <Link to="/register">
                      <CButton color="primary" className="mt-3" active tabIndex={-1}>
                        Register Now!
                      </CButton>
                    </Link> */}
                  </div>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
