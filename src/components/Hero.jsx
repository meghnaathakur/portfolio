import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { HiArrowRight } from 'react-icons/hi'
import { personal } from '../data/portfolio'
import './Hero.css'

const roles = ['LLM Engineer.', 'AI Researcher.', 'Software Developer.']

export default function Hero() {
    const [idx, setIdx] = useState(0)
    const [text, setText] = useState('')
    const [del, setDel] = useState(false)

    useEffect(() => {
        const r = roles[idx]
        let t
        if (!del && text === r) t = setTimeout(() => setDel(true), 2200)
        else if (del && text === '') { setDel(false); setIdx((i) => (i + 1) % roles.length) }
        else t = setTimeout(() => setText(r.substring(0, del ? text.length - 1 : text.length + 1)), del ? 30 : 70)
        return () => clearTimeout(t)
    }, [text, del, idx])

    const ease = [0.23, 1, 0.32, 1]

    return (
        <section className="hero" id="hero">
            <div className="hero__bg" />
            <div className="hero__orb hero__orb--1" />
            <div className="hero__orb hero__orb--2" />

            <div className="wrap hero__wrap">
                <motion.div className="hero__content"
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease }}
                >
                    <motion.p className="hero__hi"
                        initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                    >
                        Hi, I'm
                    </motion.p>

                    <motion.h1 className="hero__name"
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.7, ease }}
                    >
                        {personal.name}
                    </motion.h1>

                    <motion.div className="hero__role"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        <span>{text}</span><span className="hero__caret" />
                    </motion.div>

                    <motion.p className="hero__desc"
                        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.65, duration: 0.7, ease }}
                    >
                        {personal.headline}
                    </motion.p>

                    <motion.div className="hero__cta"
                        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.85, duration: 0.6, ease }}
                    >
                        <a href="#projects" className="btn btn--solid">View Work <HiArrowRight /></a>
                        <a href="#contact" className="btn btn--ghost">Contact</a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
