import { motion } from 'framer-motion'
import { useState } from 'react'
import { HiMail, HiLocationMarker } from 'react-icons/hi'
import { personal } from '../data/portfolio'
import './Contact.css'

const info = [
    { icon: <HiMail />, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { icon: <HiLocationMarker />, label: 'Location', value: personal.location },
]

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [sent, setSent] = useState(false)

    const submit = (e) => {
        e.preventDefault()
        window.open(
            `mailto:${personal.email}?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`
        )
        setSent(true)
        setTimeout(() => setSent(false), 3000)
    }

    return (
        <section className="section" id="contact">
            <div className="wrap">
                <motion.div className="sh"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}
                >
                    <span className="sh__label">Contact</span>
                    <h2 className="sh__title">Get in Touch</h2>
                    <p className="sh__sub">Open to research collaborations, AI projects, and opportunities.</p>
                </motion.div>

                <div className="ct__grid">
                    <motion.div className="ct__info"
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ duration: 0.5 }}
                    >
                        {info.map((item, i) => (
                            <motion.a key={i}
                                href={item.href || '#'}
                                className="ct__item card"
                                whileHover={{ x: 4 }}
                                target={item.href?.startsWith('mailto') ? undefined : undefined}
                            >
                                <span className="ct__icon">{item.icon}</span>
                                <div>
                                    <span className="ct__label">{item.label}</span>
                                    <span className="ct__value">{item.value}</span>
                                </div>
                            </motion.a>
                        ))}
                    </motion.div>

                    <motion.form className="ct__form card" onSubmit={submit}
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.1, duration: 0.5 }}
                    >
                        <div className="ct__field">
                            <label>Name</label>
                            <input type="text" required placeholder="Your name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </div>
                        <div className="ct__field">
                            <label>Email</label>
                            <input type="email" required placeholder="Your email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                        </div>
                        <div className="ct__field">
                            <label>Message</label>
                            <textarea rows="4" required placeholder="Tell me about your project..."
                                value={form.message}
                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="btn btn--solid ct__btn">
                            {sent ? '✓ Sent' : 'Send Message'}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    )
}
