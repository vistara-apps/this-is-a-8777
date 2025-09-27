import React from 'react'
import { Search, Bell, User, Sun, Moon, TrendingUp } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const Header = ({ isDarkMode, setIsDarkMode }) => {
  const { user } = useUser()

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
      isDarkMode 
        ? 'bg-dark-surface border-gray-700' 
        : 'bg-surface border-gray-200'
    }`}>
      <div className="flex items-center justify-between px-4 md:px-6 h-16">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold hidden sm:block">CryptoPulse</h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search cryptocurrencies..."
              className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors duration-200 ${
                isDarkMode
                  ? 'bg-dark-bg border-gray-600 text-dark-text placeholder-gray-400'
                  : 'bg-white border-gray-300 text-text placeholder-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              isDarkMode 
                ? 'hover:bg-dark-bg text-dark-text' 
                : 'hover:bg-gray-100 text-text'
            }`}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Notifications */}
          <button className={`relative p-2 rounded-lg transition-colors duration-200 ${
            isDarkMode 
              ? 'hover:bg-dark-bg text-dark-text' 
              : 'hover:bg-gray-100 text-text'
          }`}>
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="flex items-center space-x-2">
            <div className="hidden md:block text-right">
              <div className="text-sm font-medium">{user.email}</div>
              <div className="text-xs text-muted">{user.subscriptionTier} Plan</div>
            </div>
            <button className={`p-2 rounded-lg transition-colors duration-200 ${
              isDarkMode 
                ? 'hover:bg-dark-bg text-dark-text' 
                : 'hover:bg-gray-100 text-text'
            }`}>
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header