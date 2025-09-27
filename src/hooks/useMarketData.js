import { useState, useEffect } from 'react'

export const useMarketData = (coinIds = []) => {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (coinIds.length === 0) return

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coinIds.join(',')}&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=1h,24h,7d`
        )
        
        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }
        
        const result = await response.json()
        
        // Convert to object for easier access
        const dataObject = {}
        result.forEach(coin => {
          dataObject[coin.id] = coin
        })
        
        setData(dataObject)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000)
    
    return () => clearInterval(interval)
  }, [coinIds.join(',')])

  return { data, loading, error }
}