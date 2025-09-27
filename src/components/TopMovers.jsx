import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const TopMovers = () => {
  const [movers, setMovers] = useState({ gainers: [], losers: [] })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('gainers')

  useEffect(() => {
    const fetchTopMovers = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=percent_change_24h_desc&per_page=50&page=1&sparkline=false&price_change_percentage=24h'
        )
        const data = await response.json()
        
        const gainers = data
          .filter(coin => coin.price_change_percentage_24h > 0)
          .slice(0, 5)
          
        const losers = data
          .filter(coin => coin.price_change_percentage_24h < 0)
          .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
          .slice(0, 5)
        
        setMovers({ gainers, losers })
      } catch (error) {
        console.error('Error fetching top movers:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTopMovers()
    const interval = setInterval(fetchTopMovers, 60000) // Update every minute
    
    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price) => {
    if (price < 0.01) return `$${price.toFixed(6)}`
    if (price < 1) return `$${price.toFixed(4)}`
    return `$${price.toFixed(2)}`
  }

  const CoinItem = ({ coin, isGainer }) => (
    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
      <div className="flex items-center space-x-3">
        <img 
          src={coin.image} 
          alt={coin.name}
          className="w-8 h-8 rounded-full"
        />
        <div>
          <div className="font-medium">{coin.symbol.toUpperCase()}</div>
          <div className="text-xs text-muted">{coin.name}</div>
        </div>
      </div>
      
      <div className="text-right">
        <div className="font-medium">{formatPrice(coin.current_price)}</div>
        <div className={`text-sm flex items-center ${
          isGainer ? 'text-green-500' : 'text-red-500'
        }`}>
          {isGainer ? (
            <TrendingUp className="w-3 h-3 mr-1" />
          ) : (
            <TrendingDown className="w-3 h-3 mr-1" />
          )}
          {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-bold mb-4">Top Movers</h3>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 animate-pulse">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                <div>
                  <div className="h-4 bg-gray-200 rounded w-12 mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
              <div className="text-right">
                <div className="h-4 bg-gray-200 rounded w-16 mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-12"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-bold mb-4">Top Movers</h3>
      
      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-4">
        <button
          onClick={() => setActiveTab('gainers')}
          className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'gainers'
              ? 'bg-green-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Gainers
        </button>
        <button
          onClick={() => setActiveTab('losers')}
          className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'losers'
              ? 'bg-red-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Losers
        </button>
      </div>

      {/* Content */}
      <div className="space-y-2">
        {activeTab === 'gainers' ? (
          movers.gainers.map(coin => (
            <CoinItem key={coin.id} coin={coin} isGainer={true} />
          ))
        ) : (
          movers.losers.map(coin => (
            <CoinItem key={coin.id} coin={coin} isGainer={false} />
          ))
        )}
      </div>
    </div>
  )
}

export default TopMovers