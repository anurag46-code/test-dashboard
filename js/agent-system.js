import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

class AgentSystem {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.currentAgent = null;
        this.currentStatus = 'idle';
        this.clock = new THREE.Clock();
        
        this.agents = {
            robot: null,
            drone: null,
            hologram: null
        };
        
        this.sharedGeometries = {};
        this.init();
        this.setupEventListeners();
        this.animate();
    }
    
    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0a0a);
        
        // Camera
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 2, 5);
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: document.getElementById('canvas'),
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // Controls
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        
        // Lighting
        this.setupLighting();
        
        // Create shared geometries
        this.createSharedGeometries();
        
        // Create agents
        this.createAgents();
        
        // Set initial agent
        this.switchAgent('robot');
        
        // Window resize handler
        window.addEventListener('resize', () => this.onWindowResize());
    }
    
    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
        
        // Directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 7);
        this.scene.add(directionalLight);
        
        // Point light for glow effects
        this.pointLight = new THREE.PointLight(0x4a86e8, 1, 10);
        this.pointLight.position.set(0, 2, 0);
        this.scene.add(this.pointLight);
    }
    
    createSharedGeometries() {
        // Shared geometries for performance optimization
        this.sharedGeometries = {
            box: new THREE.BoxGeometry(1, 1, 1),
            sphere: new THREE.SphereGeometry(0.5, 8, 6),
            cylinder: new THREE.CylinderGeometry(0.3, 0.3, 1, 8),
            cone: new THREE.ConeGeometry(0.4, 1, 8),
            plane: new THREE.PlaneGeometry(2, 2)
        };
    }
    
    createAgents() {
        // Robot Agent
        this.agents.robot = this.createRobot();
        
        // Drone Agent
        this.agents.drone = this.createDrone();
        
        // Hologram Agent
        this.agents.hologram = this.createHologram();
    }
    
    createRobot() {
        const robot = new THREE.Group();
        
        // Body (main cube)
        const body = new THREE.Mesh(
            this.sharedGeometries.box,
            new THREE.MeshPhongMaterial({ 
                color: 0x4a4a4a,
                shininess: 30 
            })
        );
        body.scale.set(1.2, 1.5, 0.8);
        robot.add(body);
        
        // Head
        const head = new THREE.Mesh(
            this.sharedGeometries.sphere,
            new THREE.MeshPhongMaterial({ 
                color: 0x666666,
                shininess: 50 
            })
        );
        head.position.y = 1.2;
        robot.add(head);
        
        // Eyes
        const eyeGeometry = new THREE.SphereGeometry(0.1, 6, 4);
        const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        
        const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        leftEye.position.set(-0.2, 1.3, 0.4);
        robot.add(leftEye);
        
        const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        rightEye.position.set(0.2, 1.3, 0.4);
        robot.add(rightEye);
        
        // Arms
        const armGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1.2, 6);
        const armMaterial = new THREE.MeshPhongMaterial({ color: 0x555555 });
        
        const leftArm = new THREE.Mesh(armGeometry, armMaterial);
        leftArm.position.set(-1, 0.3, 0);
        leftArm.rotation.z = Math.PI / 6;
        robot.add(leftArm);
        
        const rightArm = new THREE.Mesh(armGeometry, armMaterial);
        rightArm.position.set(1, 0.3, 0);
        rightArm.rotation.z = -Math.PI / 6;
        robot.add(rightArm);
        
        // Legs
        const legGeometry = new THREE.CylinderGeometry(0.15, 0.15, 1, 6);
        const legMaterial = new THREE.MeshPhongMaterial({ color: 0x444444 });
        
        const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
        leftLeg.position.set(-0.3, -1.2, 0);
        robot.add(leftLeg);
        
        const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
        rightLeg.position.set(0.3, -1.2, 0);
        robot.add(rightLeg);
        
        robot.userData = {
            type: 'robot',
            animations: {},
            glowIntensity: 0
        };
        
        return robot;
    }
    
    createDrone() {
        const drone = new THREE.Group();
        
        // Main body
        const body = new THREE.Mesh(
            this.sharedGeometries.sphere,
            new THREE.MeshPhongMaterial({ 
                color: 0x2a6ea8,
                shininess: 60 
            })
        );
        body.scale.set(1, 0.8, 1);
        drone.add(body);
        
        // Propellers
        const propellerGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6);
        const propellerMaterial = new THREE.MeshPhongMaterial({ color: 0x888888 });
        
        const positions = [
            [1, 0.5, 0], [-1, 0.5, 0],
            [0, 0.5, 1], [0, 0.5, -1]
        ];
        
        positions.forEach(([x, y, z]) => {
            const propeller = new THREE.Mesh(propellerGeometry, propellerMaterial);
            propeller.position.set(x, y, z);
            propeller.rotation.x = Math.PI / 2;
            drone.add(propeller);
        });
        
        // Antenna
        const antenna = new THREE.Mesh(
            this.sharedGeometries.cylinder,
            new THREE.MeshPhongMaterial({ color: 0xff6b6b })
        );
        antenna.scale.set(0.05, 0.3, 0.05);
        antenna.position.y = 0.8;
        drone.add(antenna);
        
        drone.userData = {
            type: 'drone',
            animations: {},
            hoverOffset: 0,
            propellerSpeed: 0
        };
        
        return drone;
    }
    
    createHologram() {
        const hologram = new THREE.Group();
        
        // Main holographic form
        const core = new THREE.Mesh(
            this.sharedGeometries.sphere,
            new THREE.MeshBasicMaterial({ 
                color: 0x00ffff,
                transparent: true,
                opacity: 0.7
            })
        );
        hologram.add(core);
        
        // Outer rings
        const ringGeometry = new THREE.TorusGeometry(0.8, 0.05, 8, 12);
        const ringMaterial = new THREE.MeshBasicMaterial({ 
            color: 0x00ffff,
            transparent: true,
            opacity: 0.5
        });
        
        const ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
        ring1.rotation.x = Math.PI / 2;
        hologram.add(ring1);
        
        const ring2 = new THREE.Mesh(ringGeometry, ringMaterial);
        ring2.rotation.y = Math.PI / 2;
        hologram.add(ring2);
        
        // Data particles
        const particleCount = 20;
        const particles = new THREE.Group();
        
        for (let i = 0; i < particleCount; i++) {
            const particle = new THREE.Mesh(
                new THREE.SphereGeometry(0.03, 4, 4),
                new THREE.MeshBasicMaterial({ color: 0x88ffff })
            );
            
            particle.userData = {
                angle: Math.random() * Math.PI * 2,
                radius: 0.5 + Math.random() * 0.5,
                speed: 0.5 + Math.random() * 0.5,
                height: Math.random() * 0.5 - 0.25
            };
            
            particles.add(particle);
        }
        
        hologram.add(particles);
        hologram.userData.particles = particles;
        
        hologram.userData = {
            type: 'hologram',
            animations: {},
            pulsePhase: 0
        };
        
        return hologram;
    }
    
    switchAgent(agentType) {
        if (this.currentAgent) {
            this.scene.remove(this.currentAgent);
        }
        
        this.currentAgent = this.agents[agentType].clone();
        this.scene.add(this.currentAgent);
        
        // Update button states
        document.querySelectorAll('.agent-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.agent === agentType);
        });
        
        // Reset camera position
        this.camera.position.set(0, 2, 5);
        this.controls.reset();
        
        // Apply current status animation
        this.setStatus(this.currentStatus);
    }
    
    setStatus(status) {
        this.currentStatus = status;
        
        // Update button states
        document.querySelectorAll('.status-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.status === status);
        });
        
        // Reset any ongoing animations
        if (this.currentAgent.userData.animations) {
            Object.values(this.currentAgent.userData.animations).forEach(anim => {
                if (anim.stop) anim.stop();
            });
        }
        
        // Apply new status animation
        this.applyStatusAnimation(status);
    }
    
    applyStatusAnimation(status) {
        const agent = this.currentAgent;
        const type = agent.userData.type;
        
        switch (status) {
            case 'idle':
                this.startIdleAnimation(agent, type);
                break;
            case 'running':
                this.startRunningAnimation(agent, type);
                break;
            case 'error':
                this.startErrorAnimation(agent, type);
                break;
            case 'done':
                this.startDoneAnimation(agent, type);
                break;
        }
    }
    
    startIdleAnimation(agent, type) {
        agent.userData.animations.idle = {
            update: (delta) => {
                // Gentle floating motion
                agent.userData.hoverOffset = agent.userData.hoverOffset || 0;
                agent.userData.hoverOffset += delta * 2;
                agent.position.y = Math.sin(agent.userData.hoverOffset) * 0.1;
                
                // Slow rotation
                agent.rotation.y += delta * 0.5;
            },
            stop: () => {
                agent.position.y = 0;
            }
        };
        
        // Reset point light
        this.pointLight.intensity = 0.5;
        this.pointLight.color.set(0x4a86e8);
    }
    
    startRunningAnimation(agent, type) {
        agent.userData.animations.running = {
            update: (delta) => {
                // Faster floating with glow
                agent.userData.hoverOffset = agent.userData.hoverOffset || 0;
                agent.userData.hoverOffset += delta * 4;
                agent.position.y = Math.sin(agent.userData.hoverOffset) * 0.2;
                
                // Faster rotation
                agent.rotation.y += delta * 2;
                
                // Propeller animation for drone
                if (type === 'drone') {
                    agent.userData.propellerSpeed = agent.userData.propellerSpeed || 0;
                    agent.userData.propellerSpeed += delta * 10;
                    agent.children.forEach((child, index) => {
                        if (child.geometry === this.sharedGeometries.cylinder) {
                            child.rotation.z = agent.userData.propellerSpeed;
                        }
                    });
                }
                
                // Glow effect
                agent.userData.glowIntensity = Math.sin(agent.userData.hoverOffset * 2) * 0.5 + 0.5;
                this.pointLight.intensity = 1 + agent.userData.glowIntensity;
                this.pointLight.color.set(0x00ff00);
            },
            stop: () => {
                agent.position.y = 0;
                this.pointLight.intensity = 0.5;
            }
        };
    }
    
    startErrorAnimation(agent, type) {
        agent.userData.animations.error = {
            update: (delta) => {
                // Shaking motion
                agent.userData.shakeTime = agent.userData.shakeTime || 0;
                agent.userData.shakeTime += delta * 10;
                
                agent.position.x = Math.sin(agent.userData.shakeTime * 10) * 0.1;
                agent.position.z = Math.cos(agent.userData.shakeTime * 8) * 0.1;
                
                // Red glow
                agent.userData.glowIntensity = Math.sin(agent.userData.shakeTime * 5) * 0.5 + 0.5;
                this.pointLight.intensity = 1 + agent.userData.glowIntensity;
                this.pointLight.color.set(0xff0000);
                
                // Head shake for robot
                if (type === 'robot' && agent.children[1]) {
                    agent.children[1].rotation.x = Math.sin(agent.userData.shakeTime * 15) * 0.2;
                }
            },
            stop: () => {
                agent.position.x = 0;
                agent.position.z = 0;
                if (type === 'robot' && agent.children[1]) {
                    agent.children[1].rotation.x = 0;
                }
                this.pointLight.intensity = 0.5;
            }
        };
    }
    
    startDoneAnimation(agent, type) {
        agent.userData.animations.done = {
            update: (delta) => {
                // Pulsing motion
                agent.userData.pulseTime = agent.userData.pulseTime || 0;
                agent.userData.pulseTime += delta * 3;
                
                const pulse = Math.sin(agent.userData.pulseTime) * 0.1;
                agent.scale.setScalar(1 + pulse);
                
                // Golden glow
                agent.userData.glowIntensity = Math.sin(agent.userData.pulseTime * 2) * 0.5 + 0.5;
                this.pointLight.intensity = 1 + agent.userData.glowIntensity;
                this.pointLight.color.set(0xffd700);
                
                // Particle animation for hologram
                if (type === 'hologram' && agent.userData.particles) {
                    agent.userData.particles.children.forEach((particle, i) => {
                        particle.userData.angle += delta * particle.userData.speed;
                        particle.position.x = Math.cos(particle.userData.angle) * particle.userData.radius;
                        particle.position.z = Math.sin(particle.userData.angle) * particle.userData.radius;
                        particle.position.y = particle.userData.height + Math.sin(agent.userData.pulseTime + i) * 0.1;
                    });
                }
            },
            stop: () => {
                agent.scale.setScalar(1);
                this.pointLight.intensity = 0.5;
            }
        };
    }
    
    setupEventListeners() {
        // Agent selection
        document.querySelectorAll('.agent-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.switchAgent(btn.dataset.agent);
            });
        });
        
        // Status selection
        document.querySelectorAll('.status-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.setStatus(btn.dataset.status);
            });
        });
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const delta = this.clock.getDelta();
        
        // Update controls
        this.controls.update();
        
        // Update current agent animations
        if (this.currentAgent && this.currentAgent.userData.animations) {
            const currentAnim = this.currentAgent.userData.animations[this.currentStatus];
            if (currentAnim && currentAnim.update) {
                currentAnim.update(delta);
            }
        }
        
        // Render
        this.renderer.render(this.scene, this.camera);
        
        // Update FPS counter
        this.updatePerformanceCounter();
    }
    
    updatePerformanceCounter() {
        const fpsElement = document.getElementById('performance');
        const fps = Math.round(1 / this.clock.getDelta());
        fpsElement.textContent = `FPS: ${Math.min(fps, 60)}`;
    }
}

// Initialize the system when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new AgentSystem();
});