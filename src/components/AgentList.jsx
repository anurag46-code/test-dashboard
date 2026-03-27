import React, { useState, useEffect } from 'react'

const AgentCard = ({ agent, index }) => {
  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-500',
      idle: 'bg-yellow-500',
      error: 'bg-red-500',
      offline: 'bg-gray-500'
    }
    return colors[status] || colors.idle
  }

  const getStatusText = (status) => {
    const texts = {
      active: 'Active',
      idle: 'Idle',
      error: 'Error',
      offline: 'Offline'
    }
    return texts[status] || 'Unknown'
  }

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">A{index + 1}</span>
          </div>
          <div>
            <h3 className="font-medium text-white">{agent.name}</h3>
            <p className="text-gray-400 text-sm">{agent.type}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(agent.status)} text-white`}>
              {getStatusText(agent.status)}
            </div>
            <p className="text-gray-400 text-sm mt-1">{agent.requests} requests</p>
          </div>
          
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
        </div>
      </div>
      
      <div className="mt-4 flex justify-between text-sm text-gray-400">
        <span>Uptime: {agent.uptime}</span>
        <span>CPU: {agent.cpu}%</span>
        <span>Memory: {agent.memory}%</span>
      </div>
      
      <div className="mt-3 flex space-x-2">
        <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded text-sm transition-colors">
          View Logs
        </button>
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm transition-colors">
          Restart
        </button>
      </div>
    </div>
  )
}

const AgentList = () => {
  const [agents, setAgents] = useState([])

  useEffect(() => {
    // Mock agent data
    const mockAgents = [
      {
        id: 1,
        name: 'Main Agent',
        type: 'Core System',
        status: 'active',
        requests: 142,
        uptime: '2d 4h',
        cpu: 23,
        memory: 45
      },
      {
        id: 2,
        name: 'Web Scraper',
        type: 'Data Collection',
        status: 'idle',
        requests: 87,
        uptime: '1d 12h',
        cpu: 12,
        memory: 32
      },
      {
        id: 3,
        name: 'API Gateway',
        type: 'Communication',
        status: 'active',
        requests: 256,
        uptime: '3d 8h',
        cpu: 34,
        memory: 67
      },
      {
        id: 4,
        name: 'File Processor',
        type: 'Storage',
        status: 'error',
        requests: 42,
        uptime: '5h',
        cpu: 8,
        memory: 23
      }
    ]

    setAgents(mockAgents)

    // Simulate real-time updates
    const interval = setInterval(() => {
      setAgents(prev => prev.map(agent => ({
        ...agent,
        requests: agent.requests + Math.round(Math.random() * 5),
        cpu: Math.min(100, Math.max(0, agent.cpu + (Math.random() * 10 - 5))),
        memory: Math.min(100, Math.max(0, agent.memory + (Math.random() * 5 - 2.5)))
      })))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Active Agents</h2>
        <div className="flex items-center space-x-2">
          <span className="text-green-400 text-sm font-medium">{agents.filter(a => a.status === 'active').length} Active</span>
          <span className="text-gray-400 text-sm">/ {agents.length} Total</span>
        </div>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {agents.map((agent, index) => (
          <AgentCard key={agent.id} agent={agent} index={index} />
        ))}
      </div>

      <div className="mt-6 flex space-x-3">
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors">
          Deploy New Agent
        </button>
        <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-medium transition-colors">
          Manage All
        </button>
      </div>
    </div>
  )
}

export default AgentList