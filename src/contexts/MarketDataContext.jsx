import React, { createContext, useContext, useState, useEffect } from 'react'

const MarketDataContext = createContext()

export const useMarketData = () => {
  const context = useContext(MarketDataContext)
  if (!context) {
    throw new Error('useMarketData must be used within a MarketDataProvider')
  }
  return context
}

export const MarketDataProvider = ({ children }) => {
  const [marketData, setMarketData] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
      // Simulate price changes
      setMarketData(prev => {
        const updated = { ...prev }
        Object.keys(updated).forEach(coinId => {
          if (updated[coinId]) {
            const change = (Math.random() - 0.5) * 0.02 // ±1% change
            updated[coinId] = {
              ...updated[coinId],
              current_price: updated[coinId].current_price * (1 + change),
              price_change_percentage_24h: updated[coinId].price_change_percentage_24h + (change * 100)
            }
          }
        })
        return updated
      })
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const fetchCoinData = async (coinIds) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coinIds.join(',')}&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=1h,24h,7d`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch market data')
      }
      
      const data = await response.json()
      
      // Convert array to object for easier access
      const dataObject = {}
      data.forEach(coin => {
        dataObject[coin.id] = coin
      })
      
      setMarketData(dataObject)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching market data:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchHistoricalData = async (coinId, days = 30) => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}/ohlc?vs_currency=usd&days=${days}`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch historical data')
      }
      
      const data = await response.json()
      return data.map(([timestamp, open, high, low, close]) => ({
        timestamp,
        open,
        high,
        low,
        close,
        date: new Date(timestamp)
      }))
    } catch (err) {
      console.error('Error fetching historical data:', err)
      return []
    }
  }

  const value = {
    marketData,
    loading,
    error,
    lastUpdate,
    fetchCoinData,
    fetchHistoricalData
  }

  return (
    <MarketDataContext.Provider value={value}>
      {children}
    </MarketDataContext.Provider>
  )
}