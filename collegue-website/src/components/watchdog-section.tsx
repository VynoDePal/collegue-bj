'use client'

import { useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import {
	AlertTriangle,
	Brain,
	GitPullRequest,
	ShieldCheck,
	Shield,
	Fingerprint,
	Users,
	ArrowRight,
} from 'lucide-react'

const flowSteps = [
	{ key: 'step1', icon: AlertTriangle, color: 'text-red-500' },
	{ key: 'step2', icon: Brain, color: 'text-primary' },
	{ key: 'step3', icon: GitPullRequest, color: 'text-green-500' },
] as const

const features = [
	{ key: 'ast', icon: ShieldCheck },
	{ key: 'protection', icon: Shield },
	{ key: 'fuzzy', icon: Fingerprint },
	{ key: 'multiUser', icon: Users },
] as const

export function WatchdogSection() {
	const t = useTranslations('Watchdog')

	return (
		<section className="relative overflow-hidden px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
			<div className="mx-auto max-w-7xl">
				<motion.div
					className="text-center"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5 }}
				>
					<div className="mb-4 flex items-center justify-center gap-3">
						<Badge className="bg-primary/10 text-primary">
							{t('badges.autonomous')}
						</Badge>
						<Badge className="bg-primary/10 text-primary">
							{t('badges.multiUser')}
						</Badge>
					</div>
					<h2 className="heading-style text-4xl font-bold sm:text-5xl lg:text-6xl text-gradient-gold">
						{t('title')}
					</h2>
					<p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground/80">
						{t('subtitle')}
					</p>
				</motion.div>

				<motion.div
					className="mt-20 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.1 }}
				>
					{flowSteps.map((step, i) => (
						<div key={step.key} className="flex items-center gap-4 sm:gap-6">
							<Card className="flex h-full flex-col items-center gap-4 border-border/50 bg-card p-8 text-center transition-all duration-500 hover:shadow-[0_0_15px_hsl(43_76%_46%/0.15)] dark:hover:shadow-[0_0_15px_hsl(47_93%_54%/0.15)] hover:scale-105">
								<div
									className={`flex h-16 w-16 items-center justify-center rounded-full bg-background ring-2 ring-current/20 ${step.color}`}
								>
									<step.icon className="h-7 w-7" />
								</div>
								<p className="max-w-[160px] text-sm font-semibold uppercase tracking-wide">
									{t(`flow.${step.key}`)}
								</p>
							</Card>
							{i < flowSteps.length - 1 && (
								<ArrowRight className="hidden h-5 w-5 text-primary sm:block" />
							)}
						</div>
					))}
				</motion.div>

				<motion.div
					className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.2 }}
				>
					{features.map((feature) => (
						<div
							key={feature.key}
							className="flex items-center gap-3 rounded-lg border border-border/50 bg-card p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_15px_hsl(43_76%_46%/0.15)] dark:hover:shadow-[0_0_15px_hsl(47_93%_54%/0.15)]"
						>
							<feature.icon className="h-5 w-5 shrink-0 text-primary" />
							<span className="text-sm font-medium">
								{t(`features.${feature.key}`)}
							</span>
						</div>
					))}
				</motion.div>
			</div>
		</section>
	)
}
