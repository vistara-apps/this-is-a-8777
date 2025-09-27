import React, { useState } from 'react'
import { Plus, Bell, BellOff, Trash2, Edit } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const Alerts = () => {
  const { alerts, addAlert, removeAlert, toggleAlert } = useUser()
  const [showCreateAlert, setShowCreateAlert] = useState(false)
  const [formData, setFormData] = useState({
    pairSymbol: 'BTC/USDT',
    indicator: 'RSI',
    condition: 'crosses_above',
    threshold: 70,
    notificationMethod: 'email'
  })

  const indicators = [
    { value: 'RSI', label: 'RSI (Relative Strength Index)' },
    { value: 'MACD', label: 'MACD' },
    { value: 'MA', label: 'Moving Average' },
    { value: 'EMA', label: 'Exponential Moving Average' },
    { value: 'BB', label: 'Bollinger Bands' },
    { value: 'STOCH', label: 'Stochastic' }
  ]

  const conditions = {
    RSI: [
      { value: 'crosses_above', label: 'Crosses Above' },
      { value: 'crosses_below', label: 'Crosses Below' },
      { value: 'overbought', label: 'Overbought (>70)' },
      { value: 'oversold', label: 'Oversold (<30)' }
    ],
    MACD: [
      { value: 'bullish_crossover', label: 'Bullish Crossover' },
      { value: 'bearish_crossover', label: 'Bearish Crossover' },
      { value: 'crosses_above', label: 'Crosses Above Zero' },
      { value: 'crosses_below', label: 'Crosses Below Zero' }
    ],
    MA: [
      { value: 'price_above', label: 'Price Above MA' },
      { value: 'price_below', label: 'Price Below MA' },
      { value: 'golden_cross', label: 'Golden Cross' },
      { value: 'death_cross', label: 'Death Cross' }
    ]
  }

  const pairs = [
    'BTC/USDT', 'ETH/USDT', 'BNB/USDT', 'ADA/USDT', 'SOL/USDT',
    'DOT/USDT', 'LINK/USDT', 'AVAX/USDT', 'MATIC/USDT', 'UNI/USDT'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    addAlert(formData)
    setShowCreateAlert(false)
    setFormData({
      pairSymbol: 'BTC/USDT',
      indicator: 'RSI',
      condition: 'crosses_above',
      threshold: 70,
      notificationMethod: 'email'
    })
  }

  const getConditionDisplay = (indicator, condition, threshold) => {
    if (condition === 'overbought') return 'Overbought (>70)'
    if (condition === 'oversold') return 'Oversold (<30)'
    if (condition === 'bullish_crossover') return 'Bullish Crossover'
    if (condition === 'bearish_crossover') return 'Bearish Crossover'
    if (condition === 'crosses_above') return `Crosses Above ${threshold}`
    if (condition === 'crosses_below') return `Crosses Below ${threshold}`
    if (condition === 'price_above') return 'Price Above MA'
    if (condition === 'price_below') return 'Price Below MA'
    if (condition === 'golden_cross') return 'Golden Cross'
    if (condition === 'death_cross') return 'Death Cross'
    return condition.replace('_', ' ')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold">Trading Alerts</h1>
          <p className="text-muted mt-1">
            Get notified when market conditions meet your criteria
          </p>
        </div>
        
        <button
          onClick={() => setShowCreateAlert(true)}
          className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Alert</span>
        </button>
      </div>

      {/* Create Alert Modal */}
      {showCreateAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold mb-4">Create New Alert</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Trading Pair */}
              <div>
                <label className="block text-sm font-medium mb-1">Trading Pair</label>
                <select
                  value={formData.pairSymbol}
                  onChange={(e) => setFormData(prev => ({ ...prev, pairSymbol: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {pairs.map(pair => (
                    <option key={pair} value={pair}>{pair}</option>
                  ))}
                </select>
              </div>

              {/* Indicator */}
              <div>
                <label className="block text-sm font-medium mb-1">Technical Indicator</label>
                <select
                  value={formData.indicator}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    indicator: e.target.value,
                    condition: conditions[e.target.value]?.[0]?.value || 'crosses_above'
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {indicators.map(indicator => (
                    <option key={indicator.value} value={indicator.value}>
                      {indicator.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Condition */}
              <div>
                <label className="block text-sm font-medium mb-1">Condition</label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData(prev => ({ ...prev, condition: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {(conditions[formData.indicator] || conditions.RSI).map(condition => (
                    <option key={condition.value} value={condition.value}>
                      {condition.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Threshold */}
              {['crosses_above', 'crosses_below'].includes(formData.condition) && (
                <div>
                  <label className="block text-sm font-medium mb-1">Threshold</label>
                  <input
                    type="number"
                    value={formData.threshold}
                    onChange={(e) => setFormData(prev => ({ ...prev, threshold: parseFloat(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    step="0.01"
                  />
                </div>
              )}

              {/* Notification Method */}
              <div>
                <label className="block text-sm font-medium mb-1">Notification Method</label>
                <select
                  value={formData.notificationMethod}
                  onChange={(e) => setFormData(prev => ({ ...prev, notificationMethod: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="email">Email</option>
                  <option value="inApp">In-App Notification</option>
                  <option value="push">Push Notification</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateAlert(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Create Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Alerts List */}
      <div className="bg-surface rounded-lg shadow-sm">
        {alerts.length === 0 ? (
          <div className="p-8 text-center">
            <Bell className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium mb-2">No alerts created yet</h3>
            <p className="text-muted mb-4">
              Create your first alert to get notified of market movements
            </p>
            <button
              onClick={() => setShowCreateAlert(true)}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Create Your First Alert
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {alerts.map(alert => (
              <div key={alert.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold">{alert.pairSymbol}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        alert.active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {alert.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    
                    <p className="text-muted mb-2">
                      <strong>{alert.indicator}</strong> - {getConditionDisplay(alert.indicator, alert.condition, alert.threshold)}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted">
                      <span>Notification: {alert.notificationMethod}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleAlert(alert.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        alert.active
                          ? 'text-green-600 hover:bg-green-50'
                          : 'text-gray-400 hover:bg-gray-50'
                      }`}
                      title={alert.active ? 'Disable Alert' : 'Enable Alert'}
                    >
                      {alert.active ? (
                        <Bell className="w-5 h-5" />
                      ) : (
                        <BellOff className="w-5 h-5" />
                      )}
                    </button>
                    
                    <button
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                      title="Edit Alert"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    
                    <button
                      onClick={() => removeAlert(alert.id)}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Alert"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Alerts