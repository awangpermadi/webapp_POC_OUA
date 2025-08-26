import React, { useState, useEffect } from 'react'
import axios from 'axios'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableCaption,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'

const GetMenu1 = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fungsi untuk GET data
  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:8082/api/product')
      setData(response.data.slice(0, 10)); // Ambil 10 data pertama
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  };

  // Panggil API saat komponen pertama kali render
  useEffect(() => {
    fetchData()
  }, [])

  // Refresh data
  const handleRefresh = () => {
    setLoading(true)
    setError(null)
    fetchData()
  };

  if (loading) return <div className="loading">Memuat data...</div>
  if (error) return <div className="error">Error: {error}</div>

  return (
    <div className="api-container">
      <h1>Data from Backend Menu 2</h1>
      <button onClick={handleRefresh} className="refresh-btn">
        Refresh Data
      </button>

      <CTable striped hover responsive>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col">ID</CTableHeaderCell>
                <CTableHeaderCell scope="col">Name</CTableHeaderCell>
                <CTableHeaderCell scope="col">Price</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {data.map((data) => (
                <CTableRow key={data.id}>
                  <CTableHeaderCell scope="row">{data.id}</CTableHeaderCell>
                  <CTableDataCell>{data.name}</CTableDataCell>
                  <CTableDataCell>{data.price}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
    </div>
  );
};

export default GetMenu1