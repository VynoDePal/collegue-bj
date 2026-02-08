'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { LanguageSwitcher } from '@/components/language-switcher'
import { useActiveSection } from '@/hooks/use-active-section'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import Image from 'next/image'

const navLinks = [
	{ key: 'features', href: '#features' },
	{ key: 'tools', href: '#tools' },
	{ key: 'integration', href: '#integration' },
	{ key: 'pricing', href: '#pricing' },
] as const

export function Navbar() {
	const t = useTranslations('Navbar')
	const [isOpen, setIsOpen] = useState(false)
	const activeSection = useActiveSection()

	return (
		<header className="sticky top-0 z-50 w-full border-b border-border/40 glassmorphism">
			<nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
				<a href="#" className="flex items-center gap-3 group">
					<Image
						src="/logo.png"
						alt="Collègue MCP"
						width={36}
						height={36}
						className="rounded-lg transition-transform group-hover:scale-105"
					/>
					<span className="font-heading text-xl uppercase tracking-wider">Collègue</span>
				</a>

				<div className="hidden items-center gap-8 md:flex">
					{navLinks.map((link) => (
						<a
							key={link.key}
							href={link.href}
							className={cn(
								'relative text-xs font-semibold uppercase tracking-wide transition-all hover:text-primary',
								activeSection === link.key
									? 'text-primary'
									: 'text-muted-foreground',
							)}
						>
							{t(link.key)}
							{activeSection === link.key && (
								<motion.span
									layoutId="nav-indicator"
									className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
									transition={{ type: 'spring', stiffness: 350, damping: 30 }}
								/>
							)}
						</a>
					))}
				</div>

				<div className="hidden items-center gap-4 md:flex">
					<LanguageSwitcher />
					<ThemeToggle />
					<Button
						asChild
						size="sm"
						className="bg-primary text-primary-foreground hover:bg-primary/90 glow-gold font-sans font-bold uppercase tracking-tight"
					>
						<a
							href="https://github.com/VynoDePal/collegue"
							target="_blank"
							rel="noopener noreferrer"
						>
							{t('getStarted')}
						</a>
					</Button>
				</div>

				<div className="flex items-center gap-2 md:hidden">
					<LanguageSwitcher />
					<ThemeToggle />
					<Button
						variant="ghost"
						size="icon"
						onClick={() => setIsOpen(!isOpen)}
						aria-label="Toggle menu"
					>
						{isOpen ? (
							<X className="h-5 w-5" />
						) : (
							<Menu className="h-5 w-5" />
						)}
					</Button>
				</div>
			</nav>

			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.3, ease: 'easeInOut' }}
						className="overflow-hidden border-t border-border/40 glassmorphism md:hidden"
					>
						<div className="flex flex-col gap-2 px-4 py-6">
							{navLinks.map((link, i) => (
								<motion.a
									key={link.key}
									href={link.href}
									initial={{ x: -20, opacity: 0 }}
									animate={{ x: 0, opacity: 1 }}
									transition={{ delay: i * 0.05 }}
									className={cn(
										'rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-accent/50 hover:text-primary',
										activeSection === link.key
											? 'text-primary bg-accent/30'
											: 'text-muted-foreground',
									)}
									onClick={() => setIsOpen(false)}
								>
									{t(link.key)}
								</motion.a>
							))}
							<Button
								asChild
								size="sm"
								className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 glow-gold uppercase font-bold tracking-tight"
							>
								<a
									href="https://github.com/VynoDePal/collegue"
									target="_blank"
									rel="noopener noreferrer"
								>
									{t('getStarted')}
								</a>
							</Button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</header>
	)
}
