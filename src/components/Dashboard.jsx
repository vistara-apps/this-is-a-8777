import React, { useEffect } from 'react'
import { useUser } from '../contexts/UserContext'
import { useMarketData } from '../contexts/MarketDataContext'
import MarketOverview from './MarketOverview'
import PriceChart from './PriceChart'
import TopMovers from './TopMovers'
import ActiveAlerts from './ActiveAlerts'

const Dashboard = () => {
  const { user } = useUser()
  const { fetchCoinData, marketData, loading } = useMarketData()

  useEffect(() => {
    // Fetch data for watchlist coins
    if (user.watchlist.length > 0) {
      fetchCoinData(user.watchlist)
    }
  }, [user.watchlist])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted mt-1">
          Real-time market analysis and insights
        </p>
      </div>

      {/* Market Overview */}
      <MarketOverview />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Price Chart - Takes 2 columns on large screens */}
        <div className="lg:col-span-2">
          <PriceChart />
        </div>

        {/* Sidebar Content */}
        <div className="space-y-6">
          <TopMovers />
          <ActiveAlerts />
        </div>
      </div>
    </div>
  )
}

export default Dashboard