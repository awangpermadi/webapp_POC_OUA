import React from 'react'
import { CCard, CCardHeader, CCardBody } from '@coreui/react'
import { DocsLink } from 'src/components'

const Home = () => {
  const username = localStorage.getItem('username');
  return (
      <CCard className="mb-4">
        <CCardBody>
          <h1>Welcome {username}</h1>
          <p>You have successfully logged in!</p>
        </CCardBody>
      </CCard>
    )
}

export default Home
