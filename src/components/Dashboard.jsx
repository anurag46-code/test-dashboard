import React from 'react'
import Header from './Header'
import StatsGrid from './StatsGrid'
import PerformanceChart from './PerformanceChart'
import AgentList from './AgentList'

const Dashboard = ({ systemStatus }) => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <StatsGrid systemStatus={systemStatus} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Performance Chart */}
          <div className="lg:col-span-1">
            <PerformanceChart systemStatus={systemStatus} />
          </div>
          
          {/* Agent List */}
          <div className="lg:col-span-1">
            <AgentList />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard