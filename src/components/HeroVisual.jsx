import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, MeshTransmissionMaterial, Environment } from '@react-three/drei'

function GlassShape() {
    const mesh = useRef()

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.x = state.clock.elapsedTime * 0.2
            mesh.current.rotation.y = state.clock.elapsedTime * 0.15
        }
    })

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <Icosahedron ref={mesh} args={[1, 0]} scale={2.2}>
                <MeshTransmissionMaterial
                    backside
                    samples={16}
                    resolution={1024}
                    transmission={1}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                    thickness={0.5}
                    chromaticAberration={0.06}
                    anisotropy={0.1}
                    distortion={0}
                    distortionScale={0}
                    temporalDistortion={0}
                    ior={1.5}
                    color="#FAFAF9"
                    background="white"
                />
            </Icosahedron>
        </Float>
    )
}

export default function HeroVisual() {
    return (
        <div className="hero-visual-container" style={{ width: '100%', height: '100%' }}>
            <Canvas alpha dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 45 }}>
                <Environment preset="city" />
                <GlassShape />
                {/* Subtle accent light */}
                <pointLight position={[10, 10, 10]} intensity={0.5} color="#2D3047" />
            </Canvas>
        </div>
    )
}
