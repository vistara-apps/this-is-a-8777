import React, { useState } from 'react'
import { Play, Settings, Download, BarChart3 } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const Backtesting = () => {
  const [strategy, setStrategy] = useState({
    pair: 'BTC/USDT',
    startDate: '2023-01-01',
    endDate: '2024-01-01',
    initialCapital: 10000,
    buyCondition: 'MA_CROSS',
    sellCondition: 'MA_CROSS',
    stopLoss: 5,
    takeProfit: 10
  })

  const [results, setResults] = useState(null)
  const [isRunning, setIsRunning] = useState(false)

  const pairs = [
    'BTC/USDT', 'ETH/USDT', 'BNB/USDT', 'ADA/USDT', 'SOL/USDT'
  ]

  const strategies = [
    { value: 'MA_CROSS', label: 'Moving Average Crossover' },
    { value: 'RSI_OVERSOLD', label: 'RSI Oversold/Overbought' },
    { value: 'MACD_SIGNAL', label: 'MACD Signal Line' },
    { value: 'BOLLINGER_BANDS', label: 'Bollinger Bands' },
    { value: 'CUSTOM', label: 'Custom Strategy' }
  ]

  // Mock backtest results
  const mockResults = {
    totalReturn: 45.67,
    totalTrades: 23,
    winRate: 65.22,
    profitFactor: 1.87,
    maxDrawdown: -12.34,
    sharpeRatio: 1.42,
    equityCurve: [
      { date: '2023-01', value: 10000 },
      { date: '2023-02', value: 10500 },
      { date: '2023-03', value: 9800 },
      { date: '2023-04', value: 11200 },
      { date: '2023-05', value: 11800 },
      { date: '2023-06', value: 10900 },
      { date: '2023-07', value: 12300 },
      { date: '2023-08', value: 13100 },
      { date: '2023-09', value: 12800 },
      { date: '2023-10', value: 13900 },
      { date: '2023-11', value: 14200 },
      { date: '2023-12', value: 14567 }
    ],
    trades: [
      { id: 1, date: '2023-01-15', type: 'BUY', price: 21000, amount: 0.476, pnl: 0 },
      { id: 2, date: '2023-01-28', type: 'SELL', price: 22500, amount: 0.476, pnl: 714 },
      { id: 3, date: '2023-02-10', type: 'BUY', price: 23000, amount: 0.463, pnl: 0 },
      { id: 4, date: '2023-02-25', type: 'SELL', price: 24200, amount: 0.463, pnl: 556 },
      { id: 5, date: '2023-03-08', type: 'BUY', price: 20500, amount: 0.549, pnl: 0 }
    ]
  }

  const runBacktest = async () => {
    setIsRunning(true)
    
    // Simulate API call delay
    setTimeout(() => {
      setResults(mockResults)
      setIsRunning(false)
    }, 3000)
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value)
  }

  const formatPercent = (value) => {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Strategy Backtesting</h1>
        <p className="text-muted mt-1">
          Test your trading strategies on historical data
        </p>
      </div>

      {/* Strategy Configuration */}
      <div className="bg-surface rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-4">Strategy Configuration</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Trading Pair */}
          <div>
            <label className="block text-sm font-medium mb-1">Trading Pair</label>
            <select
              value={strategy.pair}
              onChange={(e) => setStrategy(prev => ({ ...prev, pair: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {pairs.map(pair => (
                <option key={pair} value={pair}>{pair}</option>
              ))}
            </select>
          </div>

          {/* Start Date */}
          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <input
              type="date"
              value={strategy.startDate}
              onChange={(e) => setStrategy(prev => ({ ...prev, startDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block text-sm font-medium mb-1">End Date</label>
            <input
              type="date"
              value={strategy.endDate}
              onChange={(e) => setStrategy(prev => ({ ...prev, endDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Initial Capital */}
          <div>
            <label className="block text-sm font-medium mb-1">Initial Capital ($)</label>
            <input
              type="number"
              value={strategy.initialCapital}
              onChange={(e) => setStrategy(prev => ({ ...prev, initialCapital: parseFloat(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              step="100"
            />
          </div>

          {/* Buy Strategy */}
          <div>
            <label className="block text-sm font-medium mb-1">Buy Strategy</label>
            <select
              value={strategy.buyCondition}
              onChange={(e) => setStrategy(prev => ({ ...prev, buyCondition: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {strategies.map(strat => (
                <option key={strat.value} value={strat.value}>{strat.label}</option>
              ))}
            </select>
          </div>

          {/* Sell Strategy */}
          <div>
            <label className="block text-sm font-medium mb-1">Sell Strategy</label>
            <select
              value={strategy.sellCondition}
              onChange={(e) => setStrategy(prev => ({ ...prev, sellCondition: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {strategies.map(strat => (
                <option key={strat.value} value={strat.value}>{strat.label}</option>
              ))}
            </select>
          </div>

          {/* Stop Loss */}
          <div>
            <label className="block text-sm font-medium mb-1">Stop Loss (%)</label>
            <input
              type="number"
              value={strategy.stopLoss}
              onChange={(e) => setStrategy(prev => ({ ...prev, stopLoss: parseFloat(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              step="0.1"
            />
          </div>

          {/* Take Profit */}
          <div>
            <label className="block text-sm font-medium mb-1">Take Profit (%)</label>
            <input
              type="number"
              value={strategy.takeProfit}
              onChange={(e) => setStrategy(prev => ({ ...prev, takeProfit: parseFloat(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              step="0.1"
            />
          </div>
        </div>

        {/* Run Backtest Button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={runBacktest}
            disabled={isRunning}
            className="flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            <span>{isRunning ? 'Running Backtest...' : 'Run Backtest'}</span>
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isRunning && (
        <div className="bg-surface rounded-lg p-8 shadow-sm text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <h3 className="text-lg font-medium mb-2">Running Backtest</h3>
          <p className="text-muted">
            Analyzing historical data and executing strategy...
          </p>
        </div>
      )}

      {/* Results */}
      {results && (
        <div className="space-y-6">
          {/* Performance Metrics */}
          <div className="bg-surface rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Performance Summary</h2>
              <button className="flex items-center space-x-2 text-primary hover:text-blue-600">
                <Download className="w-4 h-4" />
                <span>Export Results</span>
              </button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {formatPercent(results.totalReturn)}
                </p>
                <p className="text-sm text-muted">Total Return</p>
              </div>
              
              <div className="text-center">
                <p className="text-2xl font-bold">{results.totalTrades}</p>
                <p className="text-sm text-muted">Total Trades</p>
              </div>
              
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {formatPercent(results.winRate)}
                </p>
                <p className="text-sm text-muted">Win Rate</p>
              </div>
              
              <div className="text-center">
                <p className="text-2xl font-bold">{results.profitFactor}</p>
                <p className="text-sm text-muted">Profit Factor</p>
              </div>
              
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">
                  {formatPercent(results.maxDrawdown)}
                </p>
                <p className="text-sm text-muted">Max Drawdown</p>
              </div>
              
              <div className="text-center">
                <p className="text-2xl font-bold">{results.sharpeRatio}</p>
                <p className="text-sm text-muted">Sharpe Ratio</p>
              </div>
            </div>
          </div>

          {/* Equity Curve */}
          <div className="bg-surface rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Equity Curve</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={results.equityCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#666" />
                  <YAxis tickFormatter={(value) => `$${(value/1000).toFixed(0)}K`} tick={{ fontSize: 12 }} stroke="#666" />
                  <Tooltip formatter={(value) => [formatCurrency(value), 'Portfolio Value']} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Trade History */}
          <div className="bg-surface rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Recent Trades</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">P&L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {results.trades.map(trade => (
                    <tr key={trade.id}>
                      <td className="px-4 py-2 text-sm">{trade.date}</td>
                      <td className="px-4 py-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          trade.type === 'BUY' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {trade.type}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-sm">{formatCurrency(trade.price)}</td>
                      <td className="px-4 py-2 text-sm">{trade.amount.toFixed(3)}</td>
                      <td className="px-4 py-2 text-sm">
                        <span className={trade.pnl >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {trade.pnl > 0 ? `+$${trade.pnl}` : trade.pnl === 0 ? '-' : `-$${Math.abs(trade.pnl)}`}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Backtesting