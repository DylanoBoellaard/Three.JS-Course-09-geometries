import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Object
// const geometry = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2)

// Create custom geometry
// const geometry = new THREE.BufferGeometry()

// const vertices = new Float32Array([
//     0, 0, 0, // First vertex (X, Y, Z)
//     0, 1, 0, // Second vertex
//     1, 0, 0, // Third vertex
// ])

// itemSize = 3 because there are 3 values (components) per vertex
// const bufferAttribute = new THREE.BufferAttribute(vertices, 3)

// Set the position attribute for the geometry
// geometry.setAttribute('position', bufferAttribute)

// Create a bunch of random triangles
const geometry = new THREE.BufferGeometry()

const triangleCount = 50
// const verticesPerTriangle = 3
// const coordsPerVertex = 3 // x, y, z

// const positions = new Float32Array(
//     triangleCount * verticesPerTriangle * coordsPerVertex
// )

// for (let i = 0; i < triangleCount; i++)
// {
//     // For each triangle, we need to define 3 vertices
//     for (let j = 0; j < verticesPerTriangle; j++)
//     {
//         // Calculate the index for the current vertex
//         const index = (i * verticesPerTriangle + j) * coordsPerVertex

//         // Random position between -2 and +2
//         positions[index + 0] = (Math.random() - 0.5) * 4 // X
//         positions[index + 1] = (Math.random() - 0.5) * 4 // Y
//         positions[index + 2] = (Math.random() - 0.5) * 4 // Z
//     }
// }

// Attach positions to geometry
// geometry.setAttribute(
//     'position',
//     new THREE.BufferAttribute(positions, 3)
// )


const positionsArray = new Float32Array(triangleCount *3 *3)
for (let i = 0; i < triangleCount * 3 * 3; i++)
{
    positionsArray[i] = (Math.random() - 0.5) * 4
}

const positionsAttribute = new THREE.BufferAttribute(positionsArray, 3)
geometry.setAttribute('position', positionsAttribute)

const material = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Animate
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()