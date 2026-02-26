import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './contexts/ProgressContext';
import { FavoriteProvider } from './contexts/FavoriteContext';
import Header from './components/Common/Header';
import Dashboard from './components/Dashboard/Dashboard';
import SessionScreen from './components/Session/SessionScreen';
import ResultScreen from './components/Results/ResultScreen';
import FavoriteList from './components/Favorites/FavoriteList';
import './App.css';

function App() {
  return (
    <Router>
      <ProgressProvider>
        <FavoriteProvider>
          <div className="App">
            <Header />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/session/:sessionId" element={<SessionScreen />} />
              <Route path="/results" element={<ResultScreen />} />
              <Route path="/favorites" element={<FavoriteList />} />
            </Routes>
          </div>
        </FavoriteProvider>
      </ProgressProvider>
    </Router>
  );
}

export default App;
