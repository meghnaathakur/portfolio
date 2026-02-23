import { motion } from 'framer-motion'
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa'
import { personal } from '../data/portfolio'
import './Footer.css'

const socials = [
    { icon: <FaEnvelope />, href: `mailto:${personal.email}`, label: 'Email' },
    { icon: <FaLinkedin />, href: personal.linkedin, label: 'LinkedIn' },
    { icon: <FaGithub />, href: 'https://github.com/meghnatkr', label: 'GitHub' },
]

export default function Footer() {
    return (
        <footer className="footer">
            <div className="wrap footer__wrap">
                <motion.div className="footer__top"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                    viewport={{ once: true }} transition={{ duration: 0.5 }}
                >
                    <p className="footer__name">{personal.name}</p>
                    <p className="footer__tag">{personal.tagline}</p>
                </motion.div>

                <div className="footer__social">
                    {socials.map((s, i) => (
                        <motion.a key={i} href={s.href} className="footer__link"
                            target={s.href.startsWith('http') ? '_blank' : undefined}
                            rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            aria-label={s.label}
                            whileHover={{ y: -3 }}
                        >{s.icon}</motion.a>
                    ))}
                </div>

                <div className="footer__bottom">
                    <p>© {new Date().getFullYear()} {personal.name}</p>
                </div>
            </div>
        </footer>
    )
}
