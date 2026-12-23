"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { PointMaterial, Points } from "@react-three/drei"
import type * as THREE from "three"
import { useTheme } from "next-themes"

function RotatingDotSphere({ color }: { color: string }) {
  const pointsRef = useRef<THREE.Points>(null!)

  const positions = useMemo(() => {
    const count = 500
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count)
      const theta = Math.sqrt(count * Math.PI) * phi
      const x = Math.cos(theta) * Math.sin(phi)
      const y = Math.sin(theta) * Math.sin(phi)
      const z = Math.cos(phi)
      const radius = 1.5
      pos[i * 3] = x * radius
      pos[i * 3 + 1] = y * radius
      pos[i * 3 + 2] = z * radius
    }
    return pos
  }, [])

  useFrame(() => {
    pointsRef.current.rotation.y += 0.005
    pointsRef.current.rotation.x += 0.002
  })

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color={color} size={0.04} sizeAttenuation={true} depthWrite={false} />
    </Points>
  )
}

export default function DotSphere() {
  const { resolvedTheme } = useTheme()
  const dotColor = resolvedTheme === "light" ? "#1e1e1e" : "#e4e4e4"

  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 4.4], fov: 45 }}>
        <RotatingDotSphere color={dotColor} />
      </Canvas>
    </div>
  )
}
