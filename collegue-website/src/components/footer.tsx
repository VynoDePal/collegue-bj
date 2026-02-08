'use client'

import { useTranslations } from 'next-intl'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import { Github } from 'lucide-react'

export function Footer() {
	const t = useTranslations('Footer')

	return (
		<footer className="border-t border-primary/20 px-4 py-16 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-7xl">
				<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
					<div className="space-y-4">
						<div className="flex items-center gap-2">
							<Image
								src="/logo.png"
								alt="Collègue MCP"
								width={28}
								height={28}
								className="rounded-md"
							/>
							<span className="font-heading text-lg uppercase tracking-wider">Collègue</span>
						</div>
						<p className="text-sm text-muted-foreground">
							{t('tagline')}
						</p>
						<div className="flex items-center gap-3">
							<a
								href="https://github.com/VynoDePal/collegue"
								target="_blank"
								rel="noopener noreferrer"
								className="text-muted-foreground transition-colors hover:text-primary"
								aria-label="GitHub"
							>
								<Github className="h-5 w-5" />
							</a>
						</div>
					</div>

					<div>
						<h4 className="mb-4 font-heading text-sm uppercase tracking-wider text-primary">
							{t('product.title')}
						</h4>
						<ul className="space-y-2">
							<li>
								<a
									href="#features"
									className="text-sm text-muted-foreground transition-colors hover:text-primary"
								>
									{t('product.features')}
								</a>
							</li>
							<li>
								<a
									href="#tools"
									className="text-sm text-muted-foreground transition-colors hover:text-primary"
								>
									{t('product.tools')}
								</a>
							</li>
							<li>
								<a
									href="#pricing"
									className="text-sm text-muted-foreground transition-colors hover:text-primary"
								>
									{t('product.pricing')}
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h4 className="mb-4 font-heading text-sm uppercase tracking-wider text-primary">
							{t('resources.title')}
						</h4>
						<ul className="space-y-2">
							<li>
								<a
									href="https://github.com/VynoDePal/collegue#readme"
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm text-muted-foreground transition-colors hover:text-primary"
								>
									{t('resources.docs')}
								</a>
							</li>
							<li>
								<a
									href="https://github.com/VynoDePal/collegue"
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm text-muted-foreground transition-colors hover:text-primary"
								>
									{t('resources.github')}
								</a>
							</li>
							<li>
								<a
									href="https://www.npmjs.com/package/@collegue/mcp"
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm text-muted-foreground transition-colors hover:text-primary"
								>
									{t('resources.npm')}
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h4 className="mb-4 font-heading text-sm uppercase tracking-wider text-primary">
							{t('legal.title')}
						</h4>
						<ul className="space-y-2">
							<li>
								<a
									href="#"
									className="text-sm text-muted-foreground transition-colors hover:text-primary"
								>
									{t('legal.privacy')}
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-sm text-muted-foreground transition-colors hover:text-primary"
								>
									{t('legal.terms')}
								</a>
							</li>
						</ul>
					</div>
				</div>

				<Separator className="my-10 bg-primary/20" />

				<p className="text-center text-sm text-muted-foreground">
					{t('copyright')}
				</p>
			</div>
		</footer>
	)
}
