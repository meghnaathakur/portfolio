import { motion } from 'framer-motion'
import { experiences } from '../data/portfolio'
import './Experience.css'

export default function Experience() {
    return (
        <section className="section" id="experience">
            <div className="wrap">
                <motion.div className="sh"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}
                >
                    <span className="sh__label">Experience</span>
                    <h2 className="sh__title">Research & Work</h2>
                </motion.div>

                <div className="exp__list">
                    {experiences.map((exp, i) => (
                        <motion.div key={i} className="exp__item card"
                            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.15, duration: 0.5 }}
                        >
                            <div className="exp__top">
                                <div>
                                    <h3 className="exp__title">{exp.title}</h3>
                                    <p className="exp__company">{exp.company}</p>
                                </div>
                                <div className="exp__right">
                                    <span className="exp__period">{exp.period}</span>
                                    {exp.current && <span className="exp__badge">Current</span>}
                                </div>
                            </div>

                            <ul className="exp__points">
                                {exp.points.map((p, j) => (
                                    <motion.li key={j}
                                        initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }} transition={{ delay: 0.2 + j * 0.06 }}
                                    >{p}</motion.li>
                                ))}
                            </ul>

                            <div className="exp__tags">
                                {exp.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
