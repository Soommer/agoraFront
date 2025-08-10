import React from 'react';
import Header from '../components/Header/Header';
import LeftColumn from '../components/LeftColumn/LeftColumn';
import './App.css';
import MainSite from '../components/MainSite/MainSite';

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


