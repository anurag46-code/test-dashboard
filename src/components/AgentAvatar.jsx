import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'

const AgentAvatar = ({ agent }) => {
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5 + agent.id) * 0.1
      
      // Status-based animation
      if (agent.status === 'running') {
        meshRef.current.rotation.y += delta * 0.5
      } else if (agent.status === 'error') {
        meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 5) * 0.1
      }
    }
  })

  const getAgentGeometry = () => {
    switch (agent.type) {
      case 'robot':
        return <boxGeometry args={[0.8, 1.2, 0.8]} />
      case 'drone':
        return <cylinderGeometry args={[0.3, 0.6, 0.4, 6]} />
      case 'hologram':
        return <octahedronGeometry args={[0.6]} />
      default:
        return <boxGeometry args={[0.8, 0.8, 0.8]} />
    }
  }

  const getAgentMaterial = () => {
    const baseColor = agent.status === 'idle' ? '#00f3ff' :
                     agent.status === 'running' ? '#00ff88' :
                     agent.status === 'error' ? '#ff0000' : '#9d00ff'
    
    return (
      <meshStandardMaterial 
        color={baseColor}
        emissive={baseColor}
        emissiveIntensity={0.3}
        transparent
        opacity={agent.type === 'hologram' ? 0.7 : 1}
      />
    )
  }

  return (
    <group position={agent.position}>
      <mesh ref={meshRef}>
        {getAgentGeometry()}
        {getAgentMaterial()}
      </mesh>
      
      {/* Status indicator */}
      <pointLight 
        position={[0, 1.5, 0]} 
        color={agent.status === 'idle' ? '#00f3ff' :
               agent.status === 'running' ? '#00ff88' :
               agent.status === 'error' ? '#ff0000' : '#9d00ff'}
        intensity={1}
        distance={2}
      />
      
      {/* Name label */}
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {agent.name}
      </Text>
    </group>
  )
}

export default AgentAvatar