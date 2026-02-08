import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { ValueProposition } from '@/components/value-proposition'
import { ToolsSection } from '@/components/tools-section'
import { WatchdogSection } from '@/components/watchdog-section'
import { IntegrationSection } from '@/components/integration-section'
import { PricingSection } from '@/components/pricing-section'
import { FAQSection } from '@/components/faq-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'
import { routing } from '@/i18n/routing'

const jsonLd = {
	'@context': 'https://schema.org',
	'@type': 'SoftwareApplication',
	name: 'Collègue MCP',
	applicationCategory: 'DeveloperApplication',
	operatingSystem: 'Any',
	description:
		'An open-source MCP server providing 15 tools for code analysis, security scanning, refactoring, testing, and DevOps integrations.',
	url: 'https://collegue-mcp.netlify.app',
	offers: {
		'@type': 'Offer',
		price: '0',
		priceCurrency: 'USD',
	},
}

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }))
}

export default function HomePage() {
	return (
		<div className="min-h-screen">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
				}}
			/>
			<a
				href="#main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none"
			>
				Skip to content
			</a>
			<Navbar />
			<main id="main-content">
				<Hero />
				<ValueProposition />
				<ToolsSection />
				<WatchdogSection />
				<IntegrationSection />
				<PricingSection />
				<FAQSection />
				<CTASection />
			</main>
			<Footer />
		</div>
	)
}
