import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Calculator from './components/Calculator';

const App = () => {
  return (
    <>
      
        <Routes>
          <Route path='/' element={<Calculator />} />
        </Routes>
      
    </>
  );
};

export default App;
