import React from 'react'
import { Bell, BellOff, Settings } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const ActiveAlerts = () => {
  const { alerts, toggleAlert } = useUser()

  return (
    <div className="bg-surface rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Active Alerts</h3>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Settings className="w-4 h-4 text-muted" />
        </button>
      </div>

      <div className="space-y-3">
        {alerts.map(alert => (
          <div 
            key={alert.id}
            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
          >
            <div className="flex-1">
              <div className="font-medium">{alert.pairSymbol}</div>
              <div className="text-sm text-muted">
                {alert.indicator} {alert.condition.replace('_', ' ')} {alert.threshold}
              </div>
            </div>
            
            <button
              onClick={() => toggleAlert(alert.id)}
              className={`p-2 rounded-lg transition-colors ${
                alert.active
                  ? 'text-green-500 hover:bg-green-50'
                  : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              {alert.active ? (
                <Bell className="w-4 h-4" />
              ) : (
                <BellOff className="w-4 h-4" />
              )}
            </button>
          </div>
        ))}
        
        {alerts.length === 0 && (
          <div className="text-center py-8 text-muted">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No active alerts</p>
            <p className="text-sm">Create alerts to get notified of market movements</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ActiveAlerts