'use client'

import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import {
	FileText,
	RefreshCw,
	TestTube,
	Play,
	ShieldAlert,
	Package,
	GitBranch,
	SearchCheck,
	Server,
	Database,
	Github,
	AlertTriangle,
	Container,
} from 'lucide-react'

const categories = [
	{
		key: 'quality',
		tools: [
			{ key: 'code_documentation', icon: FileText },
			{ key: 'code_refactoring', icon: RefreshCw },
			{ key: 'test_generation', icon: TestTube },
			{ key: 'run_tests', icon: Play },
		],
	},
	{
		key: 'security',
		tools: [
			{ key: 'secret_scan', icon: ShieldAlert },
			{ key: 'dependency_guard', icon: Package },
			{ key: 'impact_analysis', icon: GitBranch },
			{ key: 'repo_consistency_check', icon: SearchCheck },
			{ key: 'iac_guardrails_scan', icon: Server },
		],
	},
	{
		key: 'integrations',
		tools: [
			{ key: 'postgres_db', icon: Database },
			{ key: 'github_ops', icon: Github },
			{ key: 'sentry_monitor', icon: AlertTriangle },
			{ key: 'kubernetes_ops', icon: Container },
		],
	},
] as const

export function ToolsSection() {
	const t = useTranslations('Tools')

	return (
		<section id="tools" className="bg-muted/20 px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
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

				{categories.map((category, catIdx) => (
					<div key={category.key} className="mt-20">
						<motion.h3
							className="mb-10 font-heading text-2xl uppercase tracking-wider text-primary"
							initial={{ opacity: 0, x: -20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.4 }}
						>
							{t(`categories.${category.key}`)}
						</motion.h3>

						<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
							{category.tools.map((tool, toolIdx) => (
								<motion.div
									key={tool.key}
									initial={{ opacity: 0, y: 15 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{
										duration: 0.4,
										delay: toolIdx * 0.05,
									}}
								>
									<Card className="group h-full flex flex-col border-border/50 bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_15px_hsl(43_76%_46%/0.15)] dark:hover:shadow-[0_0_15px_hsl(47_93%_54%/0.15)] hover:scale-[1.02]">
										<CardHeader className="pb-4">
											<div className="flex items-start justify-between">
												<div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20 transition-all duration-300 group-hover:bg-primary/20">
													<tool.icon className="h-5 w-5 text-primary" />
												</div>
												<Badge
													variant="outline"
													className="border-primary/30 text-xs text-primary"
												>
													{t(`items.${tool.key}.tag`)}
												</Badge>
											</div>
											<CardTitle className="mt-4 font-mono text-sm font-bold tracking-wide">
												{t(`items.${tool.key}.name`)}
											</CardTitle>
											<CardDescription className="text-sm text-muted-foreground">
												{t(`items.${tool.key}.description`)}
											</CardDescription>
										</CardHeader>
									</Card>
								</motion.div>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	)
}
