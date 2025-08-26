import React, { useState, useEffect } from 'react'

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
  CFormInput,
  CButton,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'

const GetMenu1 = () => {
  const [data, setData] = useState([])
  const [displayedData, setDisplayedData] = useState([]);
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [idSearch, setIdSearch] = useState('')

  
  // Panggil API saat komponen pertama kali render
  useEffect(() => {
    // fetchData()
    const fetchData = async () => {
      try {
        const response = await fetch('http://10.90.5.33:9080/api/dashboard');
        if (!response.ok) throw new Error('Failed to fetch data');
        const datas = await response.json();
        setData(datas || []);
        setDisplayedData(datas || []);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData()
  }, [])

  const handleGeneralSearch = () => {
    if (!data) return;

    const results = data.filter(dat => {
      const id = dat.id ? dat.id.toString() : '';
      
      return (
        dat.includes(searchTerm)
      );
    });
    
    setDisplayedData(results);
    setIdSearch(''); // Clear ID search when doing general search
    setError('');
  };

  // ID search function using getDataById endpoint
  const handleIdSearch = async () => {
    if (!idSearch) {
      setDisplayedData(data);
      setError('');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const response = await fetch(`http://10.90.5.33:9080/api/dashboard/${idSearch}`);
      if (!response.ok) {
        throw new Error('Data not found');
      }
      const datas = await response.json();
      
      setDisplayedData([datas]);
      setSearchTerm(''); // Clear general search when doing ID search
    } catch (error) {
      setDisplayedData([]);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Reset to show all data
  const resetSearch = () => {
    setDisplayedData(data);
    setSearchTerm('');
    setIdSearch('');
    setError('');
  };

   if (loading && data.length === 0) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading data...</div>;
  }
  if (error) return <div className="error">Error: {error}</div>

  return (
    <div className="api-container">
      <h1>Data from Backend Menu 1</h1>

      <div className="col-auto">
        <CFormInput type="text" placeholder="Search"  value={idSearch} onChange={(e) => setIdSearch(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleIdSearch()}
        aria-label="default input example" style={{ width: 500}}/>
      </div>
      <div className="col-auto">
        <CButton color="primary" type="submit" onClick={handleIdSearch} className="mb-3" style={{ marginRight: 20, marginTop: 10 }}>
          Search
        </CButton>              
        <CButton onClick={resetSearch} color="secondary" type="submit" className="mb-3" style={{ marginRight: 20, marginTop: 10 }}>
          Refresh
        </CButton>
      </div>

      {/* <CTable striped hover responsive>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell scope="col">ID</CTableHeaderCell>
          <CTableHeaderCell scope="col">Number 1</CTableHeaderCell>
          <CTableHeaderCell scope="col">Number 2</CTableHeaderCell>
          <CTableHeaderCell scope="col">Number 3</CTableHeaderCell>
          <CTableHeaderCell scope="col">Number 4</CTableHeaderCell>
          <CTableHeaderCell scope="col">Number 5</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        {data.map((data) => (
          <CTableRow key={data.id}>
            <CTableHeaderCell scope="row">{data.id}</CTableHeaderCell>
            <CTableDataCell>{data.number1}</CTableDataCell>
            <CTableDataCell>{data.number2}</CTableDataCell>
            <CTableDataCell>{data.number3}</CTableDataCell>
            <CTableDataCell>{data.number4}</CTableDataCell>
            <CTableDataCell>{data.number5}</CTableDataCell>
          </CTableRow>
        ))}
      </CTableBody>
    </CTable> */}
      {displayedData.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          {data.length === 0 ? 'No data available' : 'No data match your search'}
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
        <CTable striped hover responsive>
          <CTableHead>
            <CTableRow>
              <CTableHeaderCell scope="col">ID</CTableHeaderCell>
              <CTableHeaderCell scope="col">Number 1</CTableHeaderCell>
              <CTableHeaderCell scope="col">Number 2</CTableHeaderCell>
              <CTableHeaderCell scope="col">Number 3</CTableHeaderCell>
              <CTableHeaderCell scope="col">Number 4</CTableHeaderCell>
              <CTableHeaderCell scope="col">Number 5</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {displayedData.map((dt) => (
              <CTableRow key={dt.id}>
                <CTableHeaderCell scope="row">{dt.id}</CTableHeaderCell>
                <CTableDataCell>{dt.number1}</CTableDataCell>
                <CTableDataCell>{dt.number2}</CTableDataCell>
                <CTableDataCell>{dt.number3}</CTableDataCell>
                <CTableDataCell>{dt.number4}</CTableDataCell>
                <CTableDataCell>{dt.number5}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
        </div>
      )}
    </div>
  );
};

export default GetMenu1