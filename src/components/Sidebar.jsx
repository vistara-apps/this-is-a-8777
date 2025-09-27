import React from 'react'
import { BarChart3, Eye, Bell, TrendingUp, Settings, HelpCircle } from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab, isDarkMode }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'watchlist', label: 'Watchlist', icon: Eye },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'backtesting', label: 'Backtesting', icon: TrendingUp },
  ]

  const secondaryItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ]

  return (
    <>
      {/* Mobile Sidebar Backdrop */}
      <div className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-50" />
      
      {/* Sidebar */}
      <aside className={`fixed top-16 left-0 z-50 w-64 h-[calc(100vh-4rem)] transition-colors duration-200 ${
        isDarkMode 
          ? 'bg-dark-surface border-gray-700' 
          : 'bg-surface border-gray-200'
      } border-r overflow-y-auto`}>
        <nav className="p-4 space-y-2">
          {/* Main Navigation */}
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-md'
                      : isDarkMode
                        ? 'text-dark-text hover:bg-dark-bg'
                        : 'text-text hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Divider */}
          <div className={`border-t my-4 ${
            isDarkMode ? 'border-gray-700' : 'border-gray-200'
          }`} />

          {/* Secondary Navigation */}
          <div className="space-y-1">
            {secondaryItems.map((item) => {
              const Icon = item.icon
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-all duration-200 ${
                    isDarkMode
                      ? 'text-dark-muted hover:text-dark-text hover:bg-dark-bg'
                      : 'text-muted hover:text-text hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Subscription Status */}
          <div className={`mt-6 p-4 rounded-lg ${
            isDarkMode ? 'bg-dark-bg' : 'bg-gray-50'
          }`}>
            <h3 className="font-semibold text-sm mb-2">Pro Plan</h3>
            <p className={`text-xs ${isDarkMode ? 'text-dark-muted' : 'text-muted'}`}>
              Full access to analysis, signals, and backtesting
            </p>
            <button className="mt-2 text-xs text-primary hover:underline">
              Upgrade to Premium
            </button>
          </div>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar