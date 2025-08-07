import React from 'react';
import Header from '../components/Header';
import LeftColumn from '../components/LeftColumn';
import './App.css';
import MainSite from '../components/MainSite';

const App: React.FC = () => {

  return (
    <div className="app">
      <Header />
      <LeftColumn/>
      <MainSite />
    </div>
  );
};

export default App;


