import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const Hero: React.FC = () => {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const navOffset = window.innerWidth < 640 ? 56 : 72
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - navOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="tf-hero" aria-labelledby="tf-hero-title">
      <div className="tf-hero__deco" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <motion.div style={{ y, opacity }} className="tf-hero__inner">
        <div className="tf-copy">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="tf-eyebrow"
          >
            Triforion Technology
          </motion.p>

          <motion.h1
            id="tf-hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="tf-title"
          >
            Website yang menggerakkan <em>bisnis Anda</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="tf-lead"
          >
            Triforion Technology membangun website profesional dan sistem bisnis untuk UMKM hingga korporasi. Desain modern, performa tinggi, dan dirancang untuk mendukung pertumbuhan serta efisiensi operasional.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.55 }}
            className="tf-cta"
          >
            <button
              onClick={() => scrollToSection('kontak')}
              className="tf-btn tf-btn--primary"
            >
              Mulai Project
              <ArrowRight aria-hidden="true" />
            </button>
            <button
              onClick={() => scrollToSection('portofolio')}
              className="tf-btn tf-btn--ghost"
            >
              Lihat Portofolio
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="tf-visual"
          aria-hidden="true"
        >
          <div className="tf-stage">
            <div className="tf-logo">
              <img src="/logo.png" alt="" />
            </div>

            <div className="tf-card tf-card--bars">
              <i style={{ height: '3em' }} />
              <i style={{ height: '4.8em' }} />
              <i className="tf-bar--iris" style={{ height: '4em' }} />
              <i className="tf-bar--lime" style={{ height: '7em' }} />
              <i style={{ height: '5.2em' }} />
              <i className="tf-bar--coral" style={{ height: '6.2em' }} />
            </div>

            <div className="tf-card tf-card--code">
              <div className="tf-dots">
                <i className="tf-dot--coral" />
                <i className="tf-dot--lime" />
                <i className="tf-dot--iris" />
              </div>
              <b className="tf-code--iris" style={{ width: '9.6em' }} />
              <b className="tf-code--lime" style={{ width: '13em', marginLeft: '2.2em' }} />
              <b className="tf-code--coral" style={{ width: '7em', marginLeft: '2.2em' }} />
              <b className="tf-code--muted" style={{ width: '11em' }} />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
