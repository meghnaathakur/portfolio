import { motion } from 'framer-motion'
import { personal, education } from '../data/portfolio'
import './About.css'

export default function About() {
    return (
        <section className="section" id="about">
            <div className="wrap">
                <motion.div className="sh"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}
                >
                    <span className="sh__label">About</span>
                    <h2 className="sh__title">Background</h2>
                </motion.div>

                <div className="about__grid">
                    <motion.div className="about__bio"
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5 }}
                    >
                        <p>{personal.bio}</p>
                    </motion.div>

                    <div className="about__edu">
                        {education.map((e, i) => (
                            <motion.div key={i} className="about__edu-item card"
                                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.4 }}
                            >
                                <span className="about__edu-period">{e.period}</span>
                                <h4 className="about__edu-degree">{e.degree}</h4>
                                <p className="about__edu-school">{e.school}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
