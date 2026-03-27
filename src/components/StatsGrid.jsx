import React from 'react'

const StatCard = ({ title, value, unit, color, icon }) => {
  const getColorClass = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600',
      green: 'from-green-500 to-green-600',
      orange: 'from-orange-500 to-orange-600',
      purple: 'from-purple-500 to-purple-600',
      red: 'from-red-500 to-red-600'
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">
            {value}{unit}
          </p>
        </div>
        <div className={`w-12 h-12 bg-gradient-to-r ${getColorClass(color)} rounded-lg flex items-center justify-center`}>
          <span className="text-white text-xl">{icon}</span>
        </div>
      </div>
      
      {typeof value === 'number' && value <= 100 && (
        <div className="mt-4">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className={`h-2 rounded-full bg-gradient-to-r ${getColorClass(color)} transition-all duration-500`}
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>0%</span>
            <span>{value}%</span>
            <span>100%</span>
          </div>
        </div>
      )}
    </div>
  )
}

const StatsGrid = ({ systemStatus }) => {
  const stats = [
    {
      title: 'CPU Usage',
      value: Math.round(systemStatus.cpu),
      unit: '%',
      color: 'blue',
      icon: '⚡'
    },
    {
      title: 'Memory Usage',
      value: Math.round(systemStatus.memory),
      unit: '%',
      color: 'green',
      icon: '🧠'
    },
    {
      title: 'Disk Usage',
      value: Math.round(systemStatus.disk),
      unit: '%',
      color: 'orange',
      icon: '💾'
    },
    {
      title: 'Network',
      value: Math.round(systemStatus.network),
      unit: '%',
      color: 'purple',
      icon: '🌐'
    },
    {
      title: 'Active Agents',
      value: systemStatus.activeAgents,
      unit: '',
      color: 'green',
      icon: '🤖'
    },
    {
      title: 'Total Requests',
      value: systemStatus.totalRequests,
      unit: '',
      color: 'red',
      icon: '📊'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}

export default StatsGrid