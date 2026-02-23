import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { personal } from '../data/portfolio'
import './Navbar.css'

const links = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState('')

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 40)
            for (let i = links.length - 1; i >= 0; i--) {
                const el = document.getElementById(links[i].id)
                if (el && el.offsetTop <= window.scrollY + 150) {
                    setActive(links[i].id)
                    break
                }
            }
        }
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const go = (id) => {
        setOpen(false)
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <motion.nav
            className={`nav ${scrolled ? 'nav--solid' : ''}`}
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
            <div className="wrap nav__wrap">
                <button className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    {personal.name}
                </button>

                <ul className="nav__links">
                    {links.map((l) => (
                        <li key={l.id}>
                            <button
                                className={`nav__link ${active === l.id ? 'nav__link--on' : ''}`}
                                onClick={() => go(l.id)}
                            >
                                {l.label}
                            </button>
                        </li>
                    ))}
                </ul>

                <button className="nav__burger" onClick={() => setOpen(!open)} aria-label="Menu">
                    {open ? <HiX /> : <HiMenuAlt3 />}
                </button>

                <AnimatePresence>
                    {open && (
                        <motion.div
                            className="nav__drawer"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        >
                            {links.map((l, i) => (
                                <motion.button
                                    key={l.id}
                                    className="nav__drawer-link"
                                    onClick={() => go(l.id)}
                                    initial={{ opacity: 0, x: 24 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    {l.label}
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    )
}
