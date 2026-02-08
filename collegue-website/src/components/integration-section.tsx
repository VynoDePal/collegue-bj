'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Copy, Check, Monitor } from 'lucide-react'

const basicConfig = `{
  "mcpServers": {
    "collegue": {
      "command": "npx",
      "args": ["-y", "@collegue/mcp@latest"]
    }
  }
}`

const fullConfig = `{
  "mcpServers": {
    "collegue": {
      "command": "npx",
      "args": ["-y", "@collegue/mcp@latest"],
      "env": {
        "POSTGRES_URL": "postgresql://user:pass@host:5432/db",
        "GITHUB_TOKEN": "ghp_xxxxxxxxxxxx",
        "SENTRY_AUTH_TOKEN": "sntrys_xxxxxxxxxxxx",
        "SENTRY_ORG": "my-organization",
        "KUBECONFIG": "~/.kube/config"
      }
    }
  }
}`

const envVars = [
	{ variable: 'POSTGRES_URL', description: 'PostgreSQL URI', tool: 'postgres_db' },
	{ variable: 'GITHUB_TOKEN', description: 'GitHub token (repo, read:org)', tool: 'github_ops' },
	{ variable: 'SENTRY_AUTH_TOKEN', description: 'Sentry auth token', tool: 'sentry_monitor' },
	{ variable: 'SENTRY_ORG', description: 'Sentry organization slug', tool: 'sentry_monitor' },
	{ variable: 'SENTRY_URL', description: 'Sentry self-hosted URL (optional)', tool: 'sentry_monitor' },
	{ variable: 'KUBECONFIG', description: 'Kubeconfig path (optional)', tool: 'kubernetes_ops' },
] as const

const ides = ['Windsurf', 'Cursor', 'Claude Desktop'] as const

export function IntegrationSection() {
	const t = useTranslations('Integration')
	const [activeTab, setActiveTab] = useState<'basic' | 'full'>('basic')
	const [copied, setCopied] = useState(false)

	const currentCode = activeTab === 'basic' ? basicConfig : fullConfig

	function handleCopy() {
		navigator.clipboard.writeText(currentCode)
		setCopied(true)
		setTimeout(() => setCopied(false), 2000)
	}

	return (
		<section id="integration" className="bg-muted/20 px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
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

				<motion.div
					className="mx-auto mt-16 max-w-3xl"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.1 }}
				>
					<div className="flex gap-2 mb-4">
						<Button
							variant={activeTab === 'basic' ? 'default' : 'outline'}
							size="sm"
							onClick={() => setActiveTab('basic')}
							className={activeTab === 'basic'
								? 'bg-primary text-primary-foreground'
								: ''}
						>
							{t('tabs.basic')}
						</Button>
						<Button
							variant={activeTab === 'full' ? 'default' : 'outline'}
							size="sm"
							onClick={() => setActiveTab('full')}
							className={activeTab === 'full'
								? 'bg-primary text-primary-foreground'
								: ''}
						>
							{t('tabs.full')}
						</Button>
					</div>

					<Card className="relative overflow-hidden border-border/50 bg-[#0d1117] p-0 glow-gold">
						<div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
							<span className="font-mono text-xs text-white/50">
								mcp_config.json
							</span>
							<Button
								variant="ghost"
								size="sm"
								onClick={handleCopy}
								className="h-7 gap-1.5 text-xs text-white/60 hover:text-white"
							>
								{copied ? (
									<>
										<Check className="h-3 w-3" />
										{t('copied')}
									</>
								) : (
									<>
										<Copy className="h-3 w-3" />
										{t('copyButton')}
									</>
								)}
							</Button>
						</div>
						<pre className="overflow-x-auto p-4">
							<code className="font-mono text-sm text-green-400">
								{currentCode}
							</code>
						</pre>
					</Card>
				</motion.div>

				<motion.div
					className="mx-auto mt-16 max-w-3xl"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.2 }}
				>
					<h3 className="mb-8 font-heading text-2xl uppercase tracking-wider text-primary">
						{t('envTable.title')}
					</h3>
					<div className="overflow-x-auto rounded-lg border border-border/50">
						<table className="w-full text-sm">
							<thead>
								<tr className="border-b border-border/50 bg-muted/50">
									<th className="px-4 py-3 text-left font-medium">
										{t('envTable.variable')}
									</th>
									<th className="px-4 py-3 text-left font-medium">
										{t('envTable.description')}
									</th>
									<th className="px-4 py-3 text-left font-medium">
										{t('envTable.tool')}
									</th>
								</tr>
							</thead>
							<tbody>
								{envVars.map((row) => (
									<tr
										key={row.variable}
										className="border-b border-border/30 last:border-0"
									>
										<td className="px-4 py-3 font-mono text-xs text-primary">
											{row.variable}
										</td>
										<td className="px-4 py-3 text-muted-foreground">
											{row.description}
										</td>
										<td className="px-4 py-3">
											<Badge variant="outline" className="text-xs">
												{row.tool}
											</Badge>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</motion.div>

				<motion.div
					className="mx-auto mt-12 max-w-3xl text-center"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.3 }}
				>
					<h3 className="mb-8 font-heading text-2xl uppercase tracking-wider text-primary">
						{t('ides.title')}
					</h3>
					<div className="flex flex-wrap items-center justify-center gap-4">
						{ides.map((ide) => (
							<Badge
								key={ide}
								variant="secondary"
								className="gap-2 border border-border/50 px-5 py-3 text-sm transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_15px_hsl(43_76%_46%/0.15)] dark:hover:shadow-[0_0_15px_hsl(47_93%_54%/0.15)]"
							>
								<Monitor className="h-4 w-4" />
								{ide}
							</Badge>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	)
}
