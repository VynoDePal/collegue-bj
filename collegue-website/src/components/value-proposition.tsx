'use client'

import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Shield, Zap, Boxes } from 'lucide-react'

const cards = [
	{ key: 'security', icon: Shield },
	{ key: 'productivity', icon: Zap },
	{ key: 'integrations', icon: Boxes },
] as const

export function ValueProposition() {
	const t = useTranslations('ValueProp')

	return (
		<section id="features" className="px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
			<div className="mx-auto max-w-7xl">
				<motion.div
					className="text-center"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5 }}
				>
					<h2 className="heading-style text-4xl font-bold sm:text-5xl lg:text-6xl text-gradient-gold">
						{t('title')}
					</h2>
					<p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground/80">
						{t('subtitle')}
					</p>
				</motion.div>

				<div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{cards.map((card, i) => (
						<motion.div
							key={card.key}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.1 }}
						>
							<Card className="group relative h-full flex flex-col overflow-hidden border-border/50 bg-card transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_15px_hsl(43_76%_46%/0.15)] dark:hover:shadow-[0_0_15px_hsl(47_93%_54%/0.15)] hover:scale-[1.02]">
								<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
								<CardHeader className="relative">
									<div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20 transition-all duration-300 group-hover:bg-primary/20 group-hover:ring-primary/40">
										<card.icon className="h-7 w-7 text-primary" />
									</div>
									<CardTitle className="font-heading text-2xl uppercase tracking-wide">
										{t(`cards.${card.key}.title`)}
									</CardTitle>
									<CardDescription className="mt-3 text-base text-muted-foreground/80">
										{t(`cards.${card.key}.description`)}
									</CardDescription>
								</CardHeader>
							</Card>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	)
}
