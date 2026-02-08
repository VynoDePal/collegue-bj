'use client'

import { useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
	motion,
	useScroll,
	useTransform,
	useInView,
	animate,
} from 'framer-motion'
import { ArrowRight, BookOpen } from 'lucide-react'

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
	const ref = useRef<HTMLSpanElement>(null)
	const isInView = useInView(ref, { once: true })

	useEffect(() => {
		if (!isInView) return
		const controls = animate(0, value, {
			duration: 1.5,
			ease: 'easeOut',
			onUpdate: (latest) => {
				if (ref.current) {
					ref.current.textContent = Math.round(latest) + suffix
				}
			},
		})
		return () => controls.stop()
	}, [isInView, value, suffix])

	return <span ref={ref}>0{suffix}</span>
}

const stats = [
	{ value: 15, suffix: '', display: '15', key: 'tools' },
	{ value: 3, suffix: '+', display: '3+', key: 'languages' },
	{ value: 30, suffix: '+', display: '30+', key: 'patterns' },
	{ value: 30, suffix: 's', display: '30s', key: 'setup' },
] as const

export function Hero() {
	const t = useTranslations('Hero')
	const sectionRef = useRef<HTMLElement>(null)
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ['start start', 'end start'],
	})
	const orbY1 = useTransform(scrollYProgress, [0, 1], [0, -120])
	const orbY2 = useTransform(scrollYProgress, [0, 1], [0, -80])
	const orbY3 = useTransform(scrollYProgress, [0, 1], [0, -60])

	return (
		<section ref={sectionRef} className="relative overflow-hidden px-4 pb-32 pt-32 sm:px-6 sm:pb-48 sm:pt-48 lg:px-8 lg:pb-56 lg:pt-56">
			<div className="absolute inset-0 -z-10">
				<motion.div style={{ y: orbY1 }} className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
				<motion.div style={{ y: orbY2 }} className="absolute -right-20 top-1/4 h-[600px] w-[600px] rounded-full bg-primary/20 blur-[120px]" />
				<motion.div style={{ y: orbY3 }} className="absolute -left-20 bottom-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]" />
			</div>

			<div className="mx-auto max-w-6xl text-center">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
				>
					<h1 className="heading-style text-gradient-gold text-balance text-5xl font-bold sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter">
						{t('title').split('.')[0]}
					</h1>
				</motion.div>

				<motion.p
					className="mx-auto mt-8 max-w-3xl text-balance text-xl text-muted-foreground/80 md:text-2xl"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.2 }}
				>
					{t('subtitle')}
				</motion.p>

				<motion.div
					className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.4 }}
				>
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
							{t('cta1')}
							<ArrowRight className="h-5 w-5" />
						</a>
					</Button>
					<Button
						asChild
						variant="outline"
						size="lg"
						className="h-14 gap-3 rounded-full border-primary/30 px-8 text-base font-bold backdrop-blur-sm transition-all hover:bg-primary/10 hover:border-primary sm:h-16 sm:px-10 sm:text-lg w-full sm:w-auto"
					>
						<a
							href="https://github.com/VynoDePal/collegue#readme"
							target="_blank"
							rel="noopener noreferrer"
						>
							<BookOpen className="h-5 w-5" />
							{t('cta2')}
						</a>
					</Button>
				</motion.div>

				<motion.div
					className="mt-20 flex flex-wrap items-center justify-center gap-6"
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, delay: 0.6 }}
				>
					{stats.map((stat) => (
						<Badge
							key={stat.key}
							variant="secondary"
							className="glassmorphism group gap-3 border border-primary/20 px-6 py-3 text-base transition-all duration-300 hover:shadow-[0_0_15px_hsl(43_76%_46%/0.15)] dark:hover:shadow-[0_0_15px_hsl(47_93%_54%/0.15)] hover:scale-110"
						>
							<span className="font-heading text-2xl font-bold text-primary tracking-wider">
								<AnimatedCounter value={stat.value} suffix={stat.suffix} />
							</span>
							<span className="uppercase tracking-widest text-xs font-semibold opacity-80 group-hover:opacity-100">
								{t(`stats.${stat.key}`)}
							</span>
						</Badge>
					))}
				</motion.div>
			</div>
		</section>
	)
}
