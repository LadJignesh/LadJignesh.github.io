'use client'

import { useEffect, useRef } from 'react'

export default function NetworkScene() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let cancelled = false
    let dispose = () => {}

    void import('three').then(THREE => {
      if (cancelled) return
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
      } catch { return }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
      host.appendChild(renderer.domElement)
      host.dataset.ready = 'true'
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50)
      camera.position.z = 7.5
      const group = new THREE.Group()
      scene.add(group)
      const geometry = new THREE.IcosahedronGeometry(1.35, 1)
      const wireGeometry = new THREE.WireframeGeometry(geometry)
      const wireMaterial = new THREE.LineBasicMaterial({ color: '#47ef9b', transparent: true, opacity: 0.48 })
      group.add(new THREE.LineSegments(wireGeometry, wireMaterial))
      const pointsMaterial = new THREE.PointsMaterial({ color: '#d7ffe8', size: 0.055, sizeAttenuation: true })
      group.add(new THREE.Points(geometry, pointsMaterial))
      const coreGeometry = new THREE.IcosahedronGeometry(0.58, 0)
      const coreMaterial = new THREE.MeshStandardMaterial({ color: '#35e58a', metalness: 0.45, roughness: 0.3, flatShading: true, emissive: '#08733f', emissiveIntensity: 0.42 })
      const core = new THREE.Mesh(coreGeometry, coreMaterial)
      group.add(core)
      scene.add(new THREE.AmbientLight('#8affc1', 1.8))
      const light = new THREE.DirectionalLight('#ffffff', 4)
      light.position.set(3, 4, 5)
      scene.add(light)
      const ringGeometry = new THREE.TorusGeometry(1.83, 0.008, 6, 100)
      const ringMaterial = new THREE.MeshBasicMaterial({ color: '#54f3a0', transparent: true, opacity: 0.58 })
      const ring = new THREE.Mesh(ringGeometry, ringMaterial)
      ring.rotation.x = 1.08
      ring.rotation.y = 0.35
      group.add(ring)
      const particleGeometry = new THREE.SphereGeometry(0.045, 8, 8)
      const particleMaterial = new THREE.MeshBasicMaterial({ color: '#e5fff0' })
      const satellites = Array.from({ length: 4 }, () => {
        const dot = new THREE.Mesh(particleGeometry, particleMaterial)
        ring.add(dot)
        return dot
      })
      let elapsed = 0
      let last = 0
      let frame = 0
      let visible = true
      let lost = false
      const pointer = { x: 0, y: 0 }
      const media = window.matchMedia('(prefers-reduced-motion: reduce)')
      const paused = () => media.matches || document.documentElement.dataset.motion === 'off'
      const draw = () => renderer.render(scene, camera)
      const tick = (now: number) => {
        frame = 0
        if (!visible || document.hidden || lost || paused()) return
        elapsed += Math.min((now - (last || now)) / 1000, 0.04)
        last = now
        group.rotation.y = elapsed * 0.12 + pointer.x * 0.25
        group.rotation.x += (pointer.y * 0.18 - group.rotation.x) * 0.035
        core.rotation.x = elapsed * 0.23
        core.rotation.z = elapsed * 0.12
        satellites.forEach((dot, index) => {
          const angle = elapsed * 0.3 + index * Math.PI / 2
          dot.position.set(Math.cos(angle) * 1.83, Math.sin(angle) * 1.83, 0)
        })
        draw()
        frame = requestAnimationFrame(tick)
      }
      const sync = () => {
        cancelAnimationFrame(frame)
        frame = 0
        last = 0
        if (!lost) draw()
        if (visible && !document.hidden && !lost && !paused()) frame = requestAnimationFrame(tick)
      }
      const resize = new ResizeObserver(() => {
        const { width, height } = host.getBoundingClientRect()
        if (!width || !height) return
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        renderer.setSize(width, height)
        sync()
      })
      resize.observe(host)
      const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
      intersection.observe(host)
      const motionObserver = new MutationObserver(sync)
      motionObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] })
      const move = (event: PointerEvent) => {
        const rect = host.getBoundingClientRect()
        pointer.x = (event.clientX - rect.left) / rect.width - 0.5
        pointer.y = (event.clientY - rect.top) / rect.height - 0.5
      }
      const leave = () => { pointer.x = 0; pointer.y = 0 }
      const contextLost = (event: Event) => { event.preventDefault(); lost = true; host.dataset.ready = 'false'; sync() }
      const contextRestored = () => { lost = false; host.dataset.ready = 'true'; sync() }
      host.addEventListener('pointermove', move)
      host.addEventListener('pointerleave', leave)
      renderer.domElement.addEventListener('webglcontextlost', contextLost)
      renderer.domElement.addEventListener('webglcontextrestored', contextRestored)
      document.addEventListener('visibilitychange', sync)
      media.addEventListener('change', sync)
      satellites.forEach((dot, index) => dot.position.set(Math.cos(index * Math.PI / 2) * 1.83, Math.sin(index * Math.PI / 2) * 1.83, 0))
      sync()
      dispose = () => {
        cancelAnimationFrame(frame)
        resize.disconnect(); intersection.disconnect(); motionObserver.disconnect()
        host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave)
        document.removeEventListener('visibilitychange', sync); media.removeEventListener('change', sync)
        renderer.domElement.removeEventListener('webglcontextlost', contextLost)
        renderer.domElement.removeEventListener('webglcontextrestored', contextRestored)
        ;[geometry, wireGeometry, coreGeometry, ringGeometry, particleGeometry].forEach(item => item.dispose())
        ;[wireMaterial, pointsMaterial, coreMaterial, ringMaterial, particleMaterial].forEach(item => item.dispose())
        renderer.dispose(); renderer.domElement.remove(); delete host.dataset.ready
      }
    }).catch(() => { /* The static illustration remains visible if WebGL cannot load. */ })
    return () => { cancelled = true; dispose() }
  }, [])

  return <div className="network-scene" ref={hostRef} aria-hidden="true"><div className="network-fallback"><span /><span /><b>JL</b></div></div>
}
