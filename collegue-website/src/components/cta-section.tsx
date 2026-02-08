'use client'

import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
	const t = useTranslations('CTA')

	return (
		<section className="relative overflow-hidden px-4 py-32 sm:px-6 sm:py-40 lg:px-8">
			<div className="absolute inset-0 -z-10">
				<div className="absolute left-1/4 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
				<div className="absolute right-1/4 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
			</div>

			<motion.div
				className="mx-auto max-w-3xl text-center"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.5 }}
			>
				<h2 className="heading-style text-5xl font-bold sm:text-6xl lg:text-7xl text-gradient-gold">
					{t('title')}
				</h2>
				<p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground/80">
					{t('subtitle')}
				</p>
				<div className="mt-12">
					<Button
						asChild
						size="lg"
						className="glow-gold h-14 gap-3 rounded-full bg-primary px-8 text-base font-bold text-primary-foreground transition-transform hover:scale-105 sm:h-16 sm:px-10 sm:text-lg w-full sm:w-auto"
					>
						<a
							href="https://github.com/VynoDePal/collegue"
							target="_blank"
							rel="noopener noreferrer"
						>
							{t('button')}
							<ArrowRight className="h-5 w-5" />
						</a>
					</Button>
				</div>
			</motion.div>
		</section>
	)
}
