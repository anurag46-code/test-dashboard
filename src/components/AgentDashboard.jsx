import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import AgentAvatar from './AgentAvatar'

const AgentDashboard = ({ agents, toolCalls }) => {
  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-120px)]">
      {/* 3D Canvas */}
      <div className="flex-1 relative">
        <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
          <color attach="background" args={['#0a0a0a']} />
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.5} />
          <spotLight position={[0, 10, 0]} angle={0.3} intensity={1} />
          
          {agents.map((agent, index) => (
            <AgentAvatar key={agent.id} agent={agent} />
          ))}
          
          <OrbitControls enableZoom={true} enablePan={true} />
        </Canvas>
        
        {/* Loading overlay */}
        <div className="absolute top-4 left-4 bg-black/50 p-2 rounded text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>3D System: Ready</span>
          </div>
        </div>
      </div>
      
      {/* Status Panel */}
      <div className="w-full lg:w-96 bg-gray-800/50 border-l border-neon-purple/20 p-4 overflow-y-auto">
        <h2 className="text-xl font-bold text-neon-green mb-4">OpenClaw Agents</h2>
        <div className="space-y-3 mb-6">
          {agents.map(agent => (
            <div key={agent.id} className={`p-3 rounded-lg border ${
              agent.status === 'idle' ? 'border-neon-blue/50 bg-blue-900/20' :
              agent.status === 'running' ? 'border-neon-green/50 bg-green-900/20' :
              agent.status === 'error' ? 'border-red-500/50 bg-red-900/20' :
              'border-purple-500/50 bg-purple-900/20'
            }`}>
              <div className="flex justify-between items-center">
                <span className="font-semibold">{agent.name}</span>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  agent.status === 'idle' ? 'bg-neon-blue text-black' :
                  agent.status === 'running' ? 'bg-neon-green text-black' :
                  agent.status === 'error' ? 'bg-red-500 text-white' :
                  'bg-purple-500 text-white'
                }`}>
                  {agent.status.toUpperCase()}
                </span>
              </div>
              <div className="text-sm text-gray-300 mt-1">
                Type: {agent.type}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Task: {agent.currentTask}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Runtime: {agent.runtime} • Tokens: {agent.tokens}
              </div>
              <div className="text-xs text-gray-500 mt-2">
                Tools: {agent.tools?.join(', ')}
              </div>
            </div>
          ))}
        </div>
        
        <h2 className="text-xl font-bold text-neon-blue mb-4">Recent Tool Calls</h2>
        <div className="space-y-2">
          {toolCalls.map(call => (
            <div key={call.id} className="p-2 bg-gray-700/30 rounded text-sm">
              <div className="flex justify-between">
                <span className="font-medium">{call.agent}</span>
                <span className="text-neon-green text-xs">{call.time}</span>
              </div>
              <div className="text-gray-300">{call.tool}</div>
              <div className="text-gray-400 text-xs">{call.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AgentDashboard