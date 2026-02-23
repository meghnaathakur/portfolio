import { useEffect, useRef } from 'react'

/*
  Subtle AI / Neural Network Background
  - Soft floating nodes in layers
  - Gentle curved connections between them
  - Small data pulses flowing along connections
  - Mouse-reactive: nearby nodes glow brighter
  - Teal palette, very low opacity so content is always readable
*/

export default function NeuralBg() {
    const ref = useRef(null)

    useEffect(() => {
        const c = ref.current
        const ctx = c.getContext('2d')
        let id
        let W, H
        let mouse = { x: -1000, y: -1000 }
        let nodes = []
        let edges = []
        let pulses = []
        let t = 0

        const resize = () => {
            W = c.width = window.innerWidth
            H = c.height = window.innerHeight
            init()
        }

        const init = () => {
            nodes = []
            edges = []
            pulses = []

            // Create nodes spread across the canvas in a loose grid with randomness
            const cols = Math.ceil(W / 180)
            const rows = Math.ceil(H / 180)
            const gapX = W / cols
            const gapY = H / rows

            for (let col = 0; col < cols; col++) {
                for (let row = 0; row < rows; row++) {
                    nodes.push({
                        bx: gapX * (col + 0.5) + (Math.random() - 0.5) * gapX * 0.6,
                        by: gapY * (row + 0.5) + (Math.random() - 0.5) * gapY * 0.6,
                        x: 0, y: 0,
                        r: 1.5 + Math.random() * 1.5,
                        phase: Math.random() * Math.PI * 2,
                        speed: 0.0015 + Math.random() * 0.002,
                        amp: 6 + Math.random() * 10,
                    })
                }
            }

            // Connect nearby nodes (distance-based, sparse)
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].bx - nodes[j].bx
                    const dy = nodes[i].by - nodes[j].by
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 220 && Math.random() < 0.4) {
                        edges.push({ a: i, b: j })
                    }
                }
            }
        }

        const onMouse = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
        window.addEventListener('resize', resize)
        window.addEventListener('mousemove', onMouse)
        resize()

        const loop = () => {
            t++
            ctx.clearRect(0, 0, W, H)

            // Update node positions (gentle floating)
            nodes.forEach(n => {
                n.x = n.bx + Math.sin(t * n.speed + n.phase) * n.amp
                n.y = n.by + Math.cos(t * n.speed * 0.8 + n.phase * 1.3) * n.amp * 0.7
            })

            // Draw edges
            edges.forEach(e => {
                const a = nodes[e.a]
                const b = nodes[e.b]

                // Mouse proximity for edge brightness
                const mx = (a.x + b.x) / 2 - mouse.x
                const my = (a.y + b.y) / 2 - mouse.y
                const md = Math.sqrt(mx * mx + my * my)
                const prox = Math.max(0, 1 - md / 300)

                const baseOpacity = 0.04 + prox * 0.06

                ctx.beginPath()
                ctx.moveTo(a.x, a.y)
                // Soft curve
                const cpx = (a.x + b.x) / 2 + (a.y - b.y) * 0.1
                const cpy = (a.y + b.y) / 2 - (a.x - b.x) * 0.1
                ctx.quadraticCurveTo(cpx, cpy, b.x, b.y)
                ctx.strokeStyle = `rgba(45, 212, 191, ${baseOpacity})`
                ctx.lineWidth = 0.8
                ctx.stroke()
            })

            // Draw nodes
            nodes.forEach(n => {
                const dx = n.x - mouse.x
                const dy = n.y - mouse.y
                const dist = Math.sqrt(dx * dx + dy * dy)
                const prox = Math.max(0, 1 - dist / 250)

                // Outer glow on hover
                if (prox > 0.1) {
                    ctx.beginPath()
                    ctx.arc(n.x, n.y, n.r + 6, 0, Math.PI * 2)
                    ctx.fillStyle = `rgba(45, 212, 191, ${prox * 0.08})`
                    ctx.fill()
                }

                // Core dot
                ctx.beginPath()
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(45, 212, 191, ${0.15 + prox * 0.35})`
                ctx.fill()
            })

            // Spawn data pulses
            if (edges.length > 0 && Math.random() < 0.08) {
                const e = edges[Math.floor(Math.random() * edges.length)]
                pulses.push({
                    edge: e,
                    t: 0,
                    speed: 0.005 + Math.random() * 0.008,
                    size: 1.2 + Math.random(),
                })
            }

            // Draw & update pulses
            for (let i = pulses.length - 1; i >= 0; i--) {
                const p = pulses[i]
                p.t += p.speed
                if (p.t > 1) { pulses.splice(i, 1); continue }

                const a = nodes[p.edge.a]
                const b = nodes[p.edge.b]
                const cpx = (a.x + b.x) / 2 + (a.y - b.y) * 0.1
                const cpy = (a.y + b.y) / 2 - (a.x - b.x) * 0.1

                const u = p.t
                const v = 1 - u
                const px = v * v * a.x + 2 * v * u * cpx + u * u * b.x
                const py = v * v * a.y + 2 * v * u * cpy + u * u * b.y

                const fade = Math.sin(u * Math.PI)

                // Glow
                ctx.beginPath()
                ctx.arc(px, py, p.size + 3, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(94, 234, 212, ${fade * 0.08})`
                ctx.fill()

                // Dot
                ctx.beginPath()
                ctx.arc(px, py, p.size, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(94, 234, 212, ${fade * 0.4})`
                ctx.fill()
            }

            id = requestAnimationFrame(loop)
        }
        loop()

        return () => {
            cancelAnimationFrame(id)
            window.removeEventListener('resize', resize)
            window.removeEventListener('mousemove', onMouse)
        }
    }, [])

    return (
        <canvas ref={ref} style={{
            position: 'fixed', top: 0, left: 0,
            width: '100%', height: '100%',
            pointerEvents: 'none', zIndex: 0,
        }} />
    )
}
