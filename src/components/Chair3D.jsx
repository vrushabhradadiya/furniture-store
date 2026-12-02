import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, OrbitControls, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { isTouch } from './device'

/**
 * Real, scanned furniture models (glTF) from the Khronos glTF Sample Assets.
 * Wayfair LLC, CC-BY 4.0. Credit is shown in the footer.
 */
export const MODELS = {
  lounge: { url: '/models/SheenChair.glb', height: 1.75 },
  sofa: { url: '/models/GlamVelvetSofa.glb', height: 1.35 },
  tufted: { url: '/models/ChairDamaskPurplegold.glb', height: 1.8 },
}

const LEG_FINISHES = {
  natural: null, // keep the scanned material
  black: { color: '#1b1b1b', metalness: 0.2, roughness: 0.45 },
  brass: { color: '#c19a5b', metalness: 1, roughness: 0.28 },
}

const isFabric = (m) => /fabric/i.test(m.name)
const isLeg = (m) => /wood|legs|feet|frame|metal/i.test(m.name)

function Model({ model = 'lounge', fabric = null, fabricVariant = null, legs = 'natural', sway = true }) {
  const { url, height } = MODELS[model]
  const gltf = useGLTF(url)
  const group = useRef()

  // Clone the scene + materials so each canvas can be recolored independently.
  const { scene, originals } = useMemo(() => {
    const scene = gltf.scene.clone(true)
    const originals = new Map()
    scene.traverse((o) => {
      if (!o.isMesh) return
      o.castShadow = !isTouch
      o.receiveShadow = !isTouch
      o.material = o.material.clone()
      originals.set(o.material, o.material.clone())
    })
    // normalise size and sit the model on the floor at the origin
    const box = new THREE.Box3().setFromObject(scene)
    const size = box.getSize(new THREE.Vector3())
    const s = height / size.y
    scene.scale.setScalar(s)
    const b2 = new THREE.Box3().setFromObject(scene)
    const c = b2.getCenter(new THREE.Vector3())
    scene.position.set(-c.x, -b2.min.y, -c.z)
    return { scene, originals }
  }, [gltf, height])

  // Swap to one of the model's own built-in fabric variants (e.g. "Peacock Velvet").
  useEffect(() => {
    if (!fabricVariant) return
    const json = gltf.parser.json
    const fIdx = json.materials.findIndex((m) => m.name.includes(fabricVariant))
    const wIdx = fabricVariant.includes('Peacock') ? json.materials.findIndex((m) => m.name === 'wood Black') : -1
    let cancelled = false
    Promise.all([
      fIdx >= 0 ? gltf.parser.getDependency('material', fIdx) : null,
      wIdx >= 0 ? gltf.parser.getDependency('material', wIdx) : null,
    ]).then(([fm, wm]) => {
      if (cancelled) return
      scene.traverse((o) => {
        if (!o.isMesh) return
        if (fm && isFabric(o.material)) o.material = fm
        if (wm && /wood/i.test(o.material.name)) o.material = wm
      })
    })
    return () => { cancelled = true }
  }, [gltf, scene, fabricVariant])

  // Custom fabric tint + leg finish (configurator).
  useEffect(() => {
    if (fabricVariant) return
    scene.traverse((o) => {
      if (!o.isMesh) return
      const mat = o.material
      const orig = originals.get(mat)
      if (!orig) return
      if (isFabric(mat)) {
        if (fabric) {
          mat.map = null // drop the printed colour, keep weave (normal/roughness) + velvet sheen
          mat.color.set(fabric)
          if (mat.sheenColor) mat.sheenColor.set(fabric).lerp(new THREE.Color('#ffffff'), 0.35)
        } else {
          mat.copy(orig)
        }
      } else if (isLeg(mat)) {
        const f = LEG_FINISHES[legs]
        if (f) {
          mat.map = null
          mat.color.set(f.color)
          mat.metalness = f.metalness
          mat.roughness = f.roughness
        } else {
          mat.copy(orig)
        }
      }
      mat.needsUpdate = true
    })
  }, [scene, originals, fabric, legs, fabricVariant])

  useFrame((state) => {
    if (sway && group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.5 - 0.45
  })

  return (
    <group ref={group} position={[0, -1.1, 0]}>
      <primitive object={scene} />
    </group>
  )
}

// Narrow/portrait canvases (phones) get a wider field of view so the whole piece stays in frame.
function Responsive() {
  const camera = useThree((s) => s.camera)
  const { width, height } = useThree((s) => s.size)
  useEffect(() => {
    camera.fov = width / height < 1.15 ? 48 : 38
    camera.updateProjectionMatrix()
  }, [camera, width, height])
  return null
}

export default function Chair3D({
  model = 'lounge',
  fabric = null,
  fabricVariant = null,
  legs = 'natural',
  autoRotate = false,
  interactive = true,
  float = true,
}) {
  const allowRotate = interactive && !(isTouch && !autoRotate)
  const content = <Model model={model} fabric={fabric} fabricVariant={fabricVariant} legs={legs} sway={!autoRotate} />

  // Only render while on screen and the tab is visible: saves GPU / battery.
  const wrap = useRef(null)
  const [onScreen, setOnScreen] = useState(true)
  const [tabVisible, setTabVisible] = useState(() => typeof document === 'undefined' || !document.hidden)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: '100px' })
    if (wrap.current) io.observe(wrap.current)
    const onVis = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  const active = onScreen && tabVisible

  return (
    <div ref={wrap} className="h-full w-full">
    <Canvas frameloop={active ? 'always' : 'never'} shadows={!isTouch} camera={{ position: [0, 0.6, 4.4], fov: 38 }} dpr={isTouch ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !isTouch, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      style={{ touchAction: allowRotate ? 'none' : 'pan-y' }}>
      <Responsive />
      <ambientLight intensity={0.25} />
      <spotLight position={[4, 6, 4]} angle={0.35} penumbra={1} intensity={90} castShadow={!isTouch}
        shadow-mapSize={[1024, 1024]} shadow-bias={-0.0001} color="#fff4e0" />
      <pointLight position={[-4, 1.5, -2]} intensity={18} color="#A7F432" />

      <Suspense fallback={null}>
        {float ? <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.25}>{content}</Float> : content}
        {/* soft photo-studio reflections */}
        <Environment resolution={isTouch ? 128 : 256}>
          <Lightformer intensity={2.2} position={[0, 4, -2]} scale={[10, 3, 1]} />
          <Lightformer intensity={1.2} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
          <Lightformer intensity={1.2} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
          <Lightformer intensity={0.6} color="#A7F432" position={[0, -1, 4]} scale={[6, 1, 1]} />
        </Environment>
      </Suspense>

      <ContactShadows position={[0, -1.12, 0]} frames={1} opacity={0.7} scale={7} blur={2.2} far={2.5} resolution={isTouch ? 256 : 512} color="#000" />
      <OrbitControls enabled={allowRotate} enableZoom={false} enablePan={false} autoRotate={autoRotate}
        autoRotateSpeed={1.2} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 2.05} target={[0, -0.2, 0]} />
    </Canvas>
    </div>
  )
}

useGLTF.preload(MODELS.lounge.url)
