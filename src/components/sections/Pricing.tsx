import React from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Sparkles } from 'lucide-react'
import { SectionHeader } from '../common/SectionHeader'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import type { PricingPlan } from '../../types'

export const Pricing: React.FC = () => {
  const { ref, isInView } = useScrollReveal()

  const plans: PricingPlan[] = [
    {
      name: 'Starter Landing Page',
      badge: 'PROMO -30%',
      price: 'Rp 399.000',
      period: '/ project',
      desc: 'Landing page efisien untuk campaign promosi, peluncuran produk, atau profil ringkas bisnis UMKM.',
      features: [
        '1 halaman landing page',
        'Free hosting & subdomain',
        'Tombol WhatsApp direct',
        'Pengerjaan 1–3 hari',
      ],
      ctaText: 'Pilih Paket Starter',
      ctaLink:
        'https://wa.me/6281231929833?text=Halo%20Triforion%2C%20saya%20tertarik%20dengan%20Paket%20Starter%20Landing%20Page%20(Rp%20399.000).%20Bisa%20konsultasi%20detailnya%3F',
    },
    {
      name: 'Company Profile',
      badge: 'Paling Populer',
      price: 'Rp 999.000',
      period: '/ project',
      desc: 'Website resmi multi-halaman untuk memperkuat kredibilitas, branding, dan kepercayaan bisnis.',
      highlighted: true,
      features: [
        'Hingga 5 halaman',
        'Free domain & hosting 1 tahun',
        'Garansi maintenance 3 bulan',
        'Pengerjaan 5–7 hari',
      ],
      ctaText: 'Pilih Paket Populer',
      ctaLink:
        'https://wa.me/6281231929833?text=Halo%20Triforion%2C%20saya%20tertarik%20dengan%20Paket%20Company%20Profile%20(Rp%20999.000).%20Bisa%20konsultasi%20detailnya%3F',
    },
    {
      name: 'Web App & E-Commerce',
      badge: 'PROMO -20%',
      price: 'Rp 2.499.000',
      period: '/ project',
      desc: 'Platform dinamis untuk manajemen katalog, produk, pemesanan, dan operasional bisnis.',
      features: [
        'Dashboard admin (CMS)',
        'Katalog & alur pemesanan',
        'Garansi maintenance 6 bulan',
        'Pengerjaan 14–21 hari',
      ],
      ctaText: 'Pilih Paket Web App',
      ctaLink:
        'https://wa.me/6281231929833?text=Halo%20Triforion%2C%20saya%20tertarik%20dengan%20Paket%20Web%20App%20%26%20E-Commerce%20(Rp%202.499.000).%20Bisa%20konsultasi%20detailnya%3F',
    },
    {
      name: 'Custom Enterprise',
      badge: 'Solusi Khusus',
      price: 'Custom',
      period: '/ sesuai spesifikasi',
      desc: 'Pengembangan skala penuh untuk kebutuhan sistem internal, otomasi, dan integrasi khusus.',
      features: [
        'Arsitektur custom end-to-end',
        'Integrasi multi-API & cloud',
        'SLA support prioritas 1 tahun',
      ],
      ctaText: 'Konsultasi Enterprise',
      ctaLink:
        'https://wa.me/6281231929833?text=Halo%20Triforion%2C%20saya%20ingin%20konsultasi%20Paket%20Custom%20Enterprise%20untuk%20kebutuhan%20sistem%20kami.',
    },
  ]

  return (
    <section id="harga" ref={ref} className="py-12 sm:py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="PAKET & HARGA"
          title="Transparan,"
          highlight="tanpa biaya tersembunyi"
          description="Pilih paket pengembangan website yang sesuai dengan kebutuhan dan skala bisnis Anda."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`rounded-2xl flex flex-col justify-between transition-all duration-300 relative ${
                plan.highlighted
                  ? 'bg-white border-2 border-primary-500 shadow-xl shadow-primary-500/10 hover:-translate-y-1'
                  : 'bg-white border border-border shadow-xs hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 hover:-translate-y-1'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-primary-500 text-white text-[11px] font-bold rounded-full shadow-sm tracking-wide uppercase flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {plan.badge}
                </div>
              )}

              <div className="p-3 sm:p-3.5 pb-3">
                {!plan.highlighted && plan.badge && (
                  <span className="inline-block px-2 py-0.5 bg-surface text-text-muted text-[11px] font-semibold rounded-full mb-2.5">
                    {plan.badge}
                  </span>
                )}
                {plan.highlighted && <div className="h-3" />}

                <h3 className="text-base font-bold text-text-primary tracking-tight">
                  {plan.name}
                </h3>
                <p className="text-xs text-text-secondary mt-1 min-h-[36px] leading-relaxed">
                  {plan.desc}
                </p>

                <div className="mt-3.5 pt-3.5 border-t border-border">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-[1.65rem] lg:text-[1.75rem] font-extrabold text-text-primary tracking-tight">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-xs text-text-muted font-medium">
                        {plan.period}
                      </span>
                    )}
                  </div>
                  {plan.name === 'Starter Landing Page' && (
                    <p className="mt-1 text-xs text-text-muted">
                      Harga normal <span className="line-through">Rp 570.000</span>
                    </p>
                  )}
                  {plan.name === 'Company Profile' && (
                    <p className="mt-1 text-xs text-text-muted">
                      Harga normal <span className="line-through">Rp 1.998.000</span>
                    </p>
                  )}
                  {plan.name === 'Web App & E-Commerce' && (
                    <p className="mt-1 text-xs text-text-muted">
                      Harga normal <span className="line-through">Rp 3.124.000</span>
                    </p>
                  )}
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-xs font-semibold text-text-primary uppercase tracking-wider">
                    Fitur yang didapatkan:
                  </p>
                  <ul className="space-y-2 text-xs text-text-secondary">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-3 sm:p-3.5 pt-0">
                <a
                  href={plan.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold text-center transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs ${
                    plan.highlighted
                      ? 'bg-cta text-cta-text hover:bg-cta-hover shadow-sm'
                      : 'bg-surface hover:bg-primary-50 text-text-primary hover:text-primary-600 border border-border hover:border-primary-300'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
