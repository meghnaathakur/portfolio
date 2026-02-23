import { motion } from 'framer-motion'
import { certifications } from '../data/portfolio'
import './Certifications.css'

export default function Certifications() {
    return (
        <section className="section" id="certifications">
            <div className="wrap">
                <motion.div className="sh"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}
                >
                    <span className="sh__label">Certifications</span>
                    <h2 className="sh__title">Credentials</h2>
                </motion.div>

                <div className="cert__grid">
                    {certifications.map((c, i) => (
                        <motion.div key={i} className="cert__item card"
                            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.4 }}
                        >
                            <h4 className="cert__name">{c.name}</h4>
                            <span className="cert__org">{c.org}</span>
                            <span className="cert__date">{c.date}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
