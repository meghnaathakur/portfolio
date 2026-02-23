import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'
import './Projects.css'

export default function Projects() {
    return (
        <section className="section" id="projects">
            <div className="wrap">
                <motion.div className="sh"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}
                >
                    <span className="sh__label">Projects</span>
                    <h2 className="sh__title">Selected Work</h2>
                    <p className="sh__sub">AI-powered applications solving real-world problems.</p>
                </motion.div>

                <div className="proj__grid">
                    {projects.map((p, i) => (
                        <motion.div key={i} className="proj__card card"
                            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ delay: i * 0.08, duration: 0.45 }}
                            whileHover={{ y: -6, transition: { duration: 0.25 } }}
                        >
                            <div className="proj__head">
                                <h3 className="proj__title">{p.title}</h3>
                                <span className="proj__year">{p.year}</span>
                            </div>
                            <p className="proj__desc">{p.description}</p>
                            <div className="proj__tags">
                                {p.tech.map((t, j) => <span key={j} className="tag">{t}</span>)}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
