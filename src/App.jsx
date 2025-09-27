import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Watchlist from './components/Watchlist'
import Alerts from './components/Alerts'
import Backtesting from './components/Backtesting'
import { useMarketData } from './hooks/useMarketData'
import { MarketDataProvider } from './contexts/MarketDataContext'
import { UserProvider } from './contexts/UserContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'watchlist':
        return <Watchlist />
      case 'alerts':
        return <Alerts />
      case 'backtesting':
        return <Backtesting />
      default:
        return <Dashboard />
    }
  }

  return (
    <UserProvider>
      <MarketDataProvider>
        <div className={`min-h-screen transition-colors duration-200 ${
          isDarkMode ? 'bg-dark-bg text-dark-text' : 'bg-bg text-text'
        }`}>
          <Header 
            isDarkMode={isDarkMode} 
            setIsDarkMode={setIsDarkMode} 
          />
          
          <div className="flex">
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={setActiveTab}
              isDarkMode={isDarkMode}
            />
            
            <main className="flex-1 p-4 md:p-6 ml-0 md:ml-64">
              <div className="max-w-7xl mx-auto">
                {renderContent()}
              </div>
            </main>
          </div>
        </div>
      </MarketDataProvider>
    </UserProvider>
  )
}

export default App