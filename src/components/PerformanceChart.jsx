import React, { useState, useEffect } from 'react'

const PerformanceChart = ({ systemStatus }) => {
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    setChartData(prev => {
      const newData = [...prev, {
        time: new Date().toLocaleTimeString(),
        cpu: systemStatus.cpu,
        memory: systemStatus.memory,
        disk: systemStatus.disk
      }]
      
      // Keep only last 10 data points
      return newData.slice(-10)
    })
  }, [systemStatus])

  const getColorClass = (type) => {
    const colors = {
      cpu: 'from-blue-500 to-blue-600',
      memory: 'from-green-500 to-green-600',
      disk: 'from-orange-500 to-orange-600'
    }
    return colors[type] || colors.cpu
  }

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Performance Metrics</h2>
        <div className="flex space-x-2">
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm">
            Live
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm">
            History
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* CPU Usage */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-4 h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded`}></div>
            <span className="text-gray-300 text-sm">CPU</span>
          </div>
          <span className="text-white font-medium">{Math.round(systemStatus.cpu)}%</span>
        </div>
        
        {/* Memory Usage */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-4 h-4 bg-gradient-to-r from-green-500 to-green-600 rounded`}></div>
            <span className="text-gray-300 text-sm">Memory</span>
          </div>
          <span className="text-white font-medium">{Math.round(systemStatus.memory)}%</span>
        </div>
        
        {/* Disk Usage */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-4 h-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded`}></div>
            <span className="text-gray-300 text-sm">Disk</span>
          </div>
          <span className="text-white font-medium">{Math.round(systemStatus.disk)}%</span>
        </div>
      </div>

      {/* Mini Chart */}
      <div className="mt-6 bg-gray-900 rounded-lg p-4">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Time</span>
          <span>Usage</span>
        </div>
        
        <div className="h-32 relative">
          {/* CPU Line */}
          <svg className="w-full h-full">
            <path 
              d={`M 0,${100 - chartData[0]?.cpu || 0} ${chartData.map((d, i) => 
                `L ${(i / (chartData.length - 1)) * 100},${100 - d.cpu}`
              ).join(' ')}`}
              stroke="url(#cpuGradient)"
              strokeWidth="2"
              fill="none"
              className="transition-all duration-300"
            />
            <defs>
              <linearGradient id="cpuGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          {chartData.slice(-3).map((d, i) => (
            <span key={i}>{d.time.split(':').slice(0, 2).join(':')}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PerformanceChart