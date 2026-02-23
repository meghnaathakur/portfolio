import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import './Skills.css'

const categories = Object.entries(skills)

export default function Skills() {
    return (
        <section className="section" id="skills">
            <div className="wrap">
                <motion.div className="sh"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}
                >
                    <span className="sh__label">Skills</span>
                    <h2 className="sh__title">Technologies I Work With</h2>
                </motion.div>

                <div className="sk__grid">
                    {categories.map(([title, items], i) => (
                        <motion.div key={i} className="sk__group"
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.45 }}
                        >
                            <h3 className="sk__group-title">{title}</h3>
                            <div className="sk__chips">
                                {items.map((s, j) => (
                                    <motion.span key={j} className="sk__chip"
                                        whileHover={{ scale: 1.06, y: -2 }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                    >{s}</motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
