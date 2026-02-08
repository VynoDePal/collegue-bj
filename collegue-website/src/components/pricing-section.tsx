'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const tiers = ['community', 'pro', 'team'] as const

export function PricingSection() {
	const t = useTranslations('Pricing')
	const [isAnnual, setIsAnnual] = useState(false)
	const [isByok, setIsByok] = useState(false)

	function getPrice(tier: typeof tiers[number]): string {
		if (tier === 'community') return t(`tiers.${tier}.price`)

		if (isByok) {
			return isAnnual
				? t(`tiers.${tier}.priceByokAnnual`)
				: t(`tiers.${tier}.priceByok`)
		}
		return isAnnual
			? t(`tiers.${tier}.priceAnnual`)
			: t(`tiers.${tier}.price`)
	}

	return (
		<section id="pricing" className="relative overflow-hidden px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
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

				<div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
					<div className="flex items-center gap-3 rounded-full border border-border/50 bg-card p-1">
						<button
							onClick={() => setIsAnnual(false)}
							className={cn(
								'rounded-full px-4 py-1.5 text-sm font-medium transition-all',
								!isAnnual
									? 'bg-primary text-primary-foreground'
									: 'text-muted-foreground hover:text-foreground',
							)}
						>
							{t('toggle.monthly')}
						</button>
						<button
							onClick={() => setIsAnnual(true)}
							className={cn(
								'rounded-full px-4 py-1.5 text-sm font-medium transition-all',
								isAnnual
									? 'bg-primary text-primary-foreground'
									: 'text-muted-foreground hover:text-foreground',
							)}
						>
							{t('toggle.annual')}
						</button>
					</div>

					<div className="flex items-center gap-3 rounded-full border border-border/50 bg-card p-1">
						<button
							onClick={() => setIsByok(false)}
							className={cn(
								'rounded-full px-4 py-1.5 text-sm font-medium transition-all',
								!isByok
									? 'bg-primary text-primary-foreground'
									: 'text-muted-foreground hover:text-foreground',
							)}
						>
							{t('toggle.managed')}
						</button>
						<button
							onClick={() => setIsByok(true)}
							className={cn(
								'rounded-full px-4 py-1.5 text-sm font-medium transition-all',
								isByok
									? 'bg-primary text-primary-foreground'
									: 'text-muted-foreground hover:text-foreground',
							)}
						>
							{t('toggle.byok')}
						</button>
					</div>

					{isAnnual && (
						<Badge className="bg-green-500/10 text-green-600 dark:text-green-400">
							{t('annual_discount')}
						</Badge>
					)}
				</div>

				<div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{tiers.map((tier, i) => {
						const isPro = tier === 'pro'
						const features: string[] = t.raw(`tiers.${tier}.features`)

						return (
							<motion.div
								key={tier}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: i * 0.1 }}
							>
								<Card
									className={cn(
										'relative h-full flex flex-col border-border/50 transition-all duration-500 hover:scale-[1.02]',
										isPro && 'border-primary/50 glow-gold',
									)}
								>
									{isPro && (
										<div className="absolute -top-3 left-1/2 -translate-x-1/2">
											<Badge className="bg-primary text-primary-foreground">
												{t(`tiers.${tier}.popular`)}
											</Badge>
										</div>
									)}
									<CardHeader>
										<CardTitle className="font-heading text-2xl uppercase tracking-wider">
											{t(`tiers.${tier}.name`)}
										</CardTitle>
										<CardDescription>
											{t(`tiers.${tier}.description`)}
										</CardDescription>
										<div className="mt-4">
											<span className="font-heading text-5xl font-bold text-gradient-gold">
												{getPrice(tier)}
											</span>
											{tier !== 'community' && (
												<span className="text-muted-foreground">
													{t(`tiers.${tier}.period`)}
												</span>
											)}
										</div>
									</CardHeader>
									<CardContent className="flex-1">
										<ul className="space-y-3">
											{features.map((feature: string, idx: number) => (
												<li key={idx} className="flex items-start gap-2">
													<Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
													<span className="text-sm text-muted-foreground">
														{feature}
													</span>
												</li>
											))}
										</ul>
									</CardContent>
									<CardFooter className="mt-auto">
										<Button
											className={cn(
												'w-full',
												isPro
													? 'bg-primary text-primary-foreground hover:bg-primary/90'
													: 'variant-outline',
											)}
											variant={isPro ? 'default' : 'outline'}
										>
											{t(`tiers.${tier}.cta`)}
										</Button>
									</CardFooter>
								</Card>
							</motion.div>
						)
					})}
				</div>

				<p className="mt-8 text-center text-sm text-muted-foreground">
					{t('byokNote')}
				</p>
			</div>
		</section>
	)
}
