import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'demo-user',
    email: 'demo@cryptopulse.com',
    subscriptionTier: 'Pro', // Free, Pro, Premium
    watchlist: ['bitcoin', 'ethereum', 'binancecoin', 'cardano', 'solana'],
    alertSettings: {
      email: true,
      inApp: true,
      push: false
    }
  })

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      pairSymbol: 'BTC/USDT',
      indicator: 'RSI',
      condition: 'crosses_above',
      threshold: 70,
      active: true,
      notificationMethod: 'email'
    },
    {
      id: 2,
      pairSymbol: 'ETH/USDT',
      indicator: 'MACD',
      condition: 'bullish_crossover',
      threshold: 0,
      active: true,
      notificationMethod: 'inApp'
    }
  ])

  const addToWatchlist = (coinId) => {
    setUser(prev => ({
      ...prev,
      watchlist: [...prev.watchlist, coinId]
    }))
  }

  const removeFromWatchlist = (coinId) => {
    setUser(prev => ({
      ...prev,
      watchlist: prev.watchlist.filter(id => id !== coinId)
    }))
  }

  const addAlert = (alert) => {
    const newAlert = {
      ...alert,
      id: Date.now(),
      active: true
    }
    setAlerts(prev => [...prev, newAlert])
  }

  const removeAlert = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId))
  }

  const toggleAlert = (alertId) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, active: !alert.active }
          : alert
      )
    )
  }

  const value = {
    user,
    setUser,
    alerts,
    addToWatchlist,
    removeFromWatchlist,
    addAlert,
    removeAlert,
    toggleAlert
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}