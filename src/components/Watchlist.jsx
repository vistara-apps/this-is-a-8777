import React, { useEffect, useState } from 'react'
import { Plus, Star, TrendingUp, TrendingDown, X } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { useMarketData } from '../contexts/MarketDataContext'

const Watchlist = () => {
  const { user, addToWatchlist, removeFromWatchlist } = useUser()
  const { marketData, fetchCoinData, loading } = useMarketData()
  const [showAddCoin, setShowAddCoin] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])

  useEffect(() => {
    if (user.watchlist.length > 0) {
      fetchCoinData(user.watchlist)
    }
  }, [user.watchlist])

  const searchCoins = async (query) => {
    if (query.length < 2) {
      setSearchResults([])
      return
    }

    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/search?query=${query}`
      )
      const data = await response.json()
      setSearchResults(data.coins.slice(0, 10))
    } catch (error) {
      console.error('Error searching coins:', error)
    }
  }

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      searchCoins(searchQuery)
    }, 300)

    return () => clearTimeout(delayedSearch)
  }, [searchQuery])

  const formatPrice = (price) => {
    if (price < 0.01) return `$${price.toFixed(6)}`
    if (price < 1) return `$${price.toFixed(4)}`
    return `$${price.toFixed(2)}`
  }

  const formatMarketCap = (marketCap) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
    return `$${marketCap?.toFixed(2) || '0'}`
  }

  const handleAddCoin = (coinId) => {
    if (!user.watchlist.includes(coinId)) {
      addToWatchlist(coinId)
    }
    setShowAddCoin(false)
    setSearchQuery('')
    setSearchResults([])
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold">Watchlist</h1>
          <p className="text-muted mt-1">
            Track your favorite cryptocurrencies
          </p>
        </div>
        
        <button
          onClick={() => setShowAddCoin(true)}
          className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Coin</span>
        </button>
      </div>

      {/* Add Coin Modal */}
      {showAddCoin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Add Cryptocurrency</h3>
              <button
                onClick={() => {
                  setShowAddCoin(false)
                  setSearchQuery('')
                  setSearchResults([])
                }}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <input
              type="text"
              placeholder="Search for a cryptocurrency..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              autoFocus
            />
            
            {searchResults.length > 0 && (
              <div className="mt-4 max-h-60 overflow-y-auto">
                {searchResults.map(coin => (
                  <button
                    key={coin.id}
                    onClick={() => handleAddCoin(coin.id)}
                    disabled={user.watchlist.includes(coin.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                      user.watchlist.includes(coin.id)
                        ? 'bg-gray-100 cursor-not-allowed opacity-50'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <img 
                      src={coin.thumb} 
                      alt={coin.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="font-medium">{coin.name}</div>
                      <div className="text-sm text-muted">{coin.symbol.toUpperCase()}</div>
                    </div>
                    {user.watchlist.includes(coin.id) && (
                      <span className="text-sm text-green-500">Added</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Watchlist Table */}
      <div className="bg-surface rounded-lg shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted mt-2">Loading watchlist...</p>
          </div>
        ) : user.watchlist.length === 0 ? (
          <div className="p-8 text-center">
            <Star className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium mb-2">Your watchlist is empty</h3>
            <p className="text-muted mb-4">
              Add cryptocurrencies to track their performance
            </p>
            <button
              onClick={() => setShowAddCoin(true)}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Add Your First Coin
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Coin
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    24h Change
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Market Cap
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Volume
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {user.watchlist.map(coinId => {
                  const coin = marketData[coinId]
                  if (!coin) return null

                  const priceChange = coin.price_change_percentage_24h || 0
                  const isPositive = priceChange >= 0

                  return (
                    <tr key={coinId} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img 
                            src={coin.image} 
                            alt={coin.name}
                            className="w-8 h-8 rounded-full mr-3"
                          />
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {coin.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {coin.symbol.toUpperCase()}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {formatPrice(coin.current_price)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`flex items-center text-sm font-medium ${
                          isPositive ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {isPositive ? (
                            <TrendingUp className="w-4 h-4 mr-1" />
                          ) : (
                            <TrendingDown className="w-4 h-4 mr-1" />
                          )}
                          {Math.abs(priceChange).toFixed(2)}%
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatMarketCap(coin.market_cap)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatMarketCap(coin.total_volume)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => removeFromWatchlist(coinId)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Watchlist