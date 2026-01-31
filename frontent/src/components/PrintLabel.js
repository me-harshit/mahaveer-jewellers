import React, { useEffect, useState } from 'react';
import axiosInstance from '../axios_helper/axiosInstance';

const PrintLabel = ({ item }) => {
    const [itemData, setItemData] = useState(null);

  useEffect(() => {
    if (item && item.id) {
      // Fetch data for the item using the provided ID
      axiosInstance.get(`stock-items/${item.id}/`)
        .then(response => {
          setItemData(response.data);
        })
        .catch(error => {
          console.error('Error fetching item:', error);
        });
    } else {
      console.error('Item ID is undefined or missing');
    }
  }, [item]);

  if (!item) {
    return <div>Loading...</div>;
  }

  return (
    <div ref={ref} style={{ width: '100mm', height: '13mm', padding: '1mm', boxSizing: 'border-box', fontSize: '6px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', border: '1px solid #000' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5mm' }}>
          <div style={{ fontWeight: 'bold', width: '40%' }}>Code:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.code}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5mm' }}>
          <div style={{ fontWeight: 'bold', width: '40%' }}>Kund:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.kundan}</div>
          <div style={{ fontWeight: 'bold', width: '40%' }}>K_amt:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.k_amt}</div>
        </div>
        <div style={{ borderBottom: '1px solid #000', margin: '1mm 0' }}></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5mm' }}>
          <div style={{ fontWeight: 'bold', width: '40%' }}>G.wt:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.gw}</div>
          <div style={{ fontWeight: 'bold', width: '40%' }}>Moti:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.moti}</div>
          <div style={{ fontWeight: 'bold', width: '40%' }}>M_amt:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.m_amt}</div>
        </div>
        <div style={{ borderBottom: '1px solid #000', margin: '1mm 0' }}></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5mm' }}>
          <div style={{ fontWeight: 'bold', width: '40%' }}>N.wt:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.nw}</div>
          <div style={{ fontWeight: 'bold', width: '40%' }}>Po:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.po}</div>
          <div style={{ fontWeight: 'bold', width: '40%' }}>P_amt:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.p_amt}</div>
        </div>
        <div style={{ borderBottom: '1px solid #000', margin: '1mm 0' }}></div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 'bold', width: '40%' }}>Supp:</div>
          <div style={{ width: '60%', textAlign: 'right' }}>{item.supplier}</div>
        </div>
      </div>
    </div>
  );
};

export default PrintLabel;




