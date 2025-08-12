import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import eventBus from './eventBus';

const Navbardemo = () => {

  const [btn, setBtn] = useState(() => {
    const save_btn_data = localStorage.getItem('loginstorage')
    return save_btn_data ? JSON.parse(save_btn_data) : false;
  });
  const navigate = useNavigate();

  const hadlelogin = () => {
    navigate('/login');
  };
  const handleLogout = () => {
    setBtn(false);
    localStorage.removeItem('btn');
  }

  //saving the btn data in local storage and it is called after every time the btn is changed
  useEffect(() => {   
    localStorage.setItem('loginstorage', JSON.stringify(btn));
  }, [btn])
  

  useEffect(() => {
    const handleUpdateBtn = (newValue) => {
      setBtn(newValue); 
    };
    eventBus.on('updateBtn', handleUpdateBtn);
    return () => {
      eventBus.off('updateBtn', handleUpdateBtn);
    };
  }, []);


  return (
    <>
      {btn ? (
        <Button style={{ color: '#8a1a16' }} variant="link" onClick={handleLogout}>Logout</Button>
      ) : (
        <Button style={{ color: '#8a1a16' }} variant="link" onClick={hadlelogin}>Login / Register</Button>
      )}
    </>
  );
};

export default Navbardemo;