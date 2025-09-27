import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react'

const MarketOverview = () => {
  const [marketStats, setMarketStats] = useState({
    totalMarketCap: 0,
    totalVolume: 0,
    btcDominance: 0,
    activeCoins: 0,
    loading: true
  })

  useEffect(() => {
    const fetchGlobalData = async () => {
      try {
        const response = await fetch('https://api.coingecko.com/api/v3/global')
        const data = await response.json()
        
        setMarketStats({
          totalMarketCap: data.data.total_market_cap.usd,
          totalVolume: data.data.total_volume.usd,
          btcDominance: data.data.market_cap_percentage.btc,
          activeCoins: data.data.active_cryptocurrencies,
          loading: false
        })
      } catch (error) {
        console.error('Error fetching global data:', error)
        setMarketStats(prev => ({ ...prev, loading: false }))
      }
    }

    fetchGlobalData()
    const interval = setInterval(fetchGlobalData, 60000) // Update every minute
    
    return () => clearInterval(interval)
  }, [])

  const formatCurrency = (value) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
    return `$${value.toFixed(2)}`
  }

  const stats = [
    {
      label: 'Total Market Cap',
      value: formatCurrency(marketStats.totalMarketCap),
      icon: DollarSign,
      change: '+2.4%',
      positive: true
    },
    {
      label: '24h Volume',
      value: formatCurrency(marketStats.totalVolume),
      icon: Activity,
      change: '-1.2%',
      positive: false
    },
    {
      label: 'BTC Dominance',
      value: `${marketStats.btcDominance.toFixed(1)}%`,
      icon: TrendingUp,
      change: '+0.3%',
      positive: true
    },
    {
      label: 'Active Coins',
      value: marketStats.activeCoins.toLocaleString(),
      icon: TrendingDown,
      change: '+12',
      positive: true
    }
  ]

  if (marketStats.loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-surface rounded-lg p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        
        return (
          <div 
            key={index}
            className="bg-surface rounded-lg p-6 shadow-sm card-hover"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-muted text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                <div className="flex items-center mt-2">
                  {stat.positive ? (
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    stat.positive ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="p-2 bg-gray-100 rounded-lg">
                <Icon className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MarketOverview