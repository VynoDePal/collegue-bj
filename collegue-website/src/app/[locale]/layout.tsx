import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Inter, Bebas_Neue, JetBrains_Mono } from 'next/font/google'
import { routing } from '@/i18n/routing'
import { ThemeProvider } from '@/components/theme-provider'
import type { Metadata } from 'next'

const inter = Inter({
	subsets: ['latin'],
	variable: '--font-inter',
})

const bebasNeue = Bebas_Neue({
	weight: '400',
	subsets: ['latin'],
	variable: '--font-heading',
})

const jetbrainsMono = JetBrains_Mono({
	subsets: ['latin'],
	variable: '--font-mono',
})

export const metadata: Metadata = {
	metadataBase: new URL('https://collegue-mcp.netlify.app'),
	title: 'Collègue MCP — Your AI Development Colleague',
	description:
		'An open-source MCP server providing 15 tools for code analysis, security scanning, refactoring, testing, and DevOps integrations.',
	openGraph: {
		title: 'Collègue MCP',
		description: 'Your AI Development Colleague',
		images: ['/og-image.png'],
	},
	alternates: {
		languages: {
			en: '/en',
			fr: '/fr',
		},
	},
	icons: {
		icon: '/logo.png',
		apple: '/logo.png',
	},
}


interface Props {
	children: React.ReactNode
	params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Props) {
	const { locale } = await params
	if (!hasLocale(routing.locales, locale)) {
		notFound()
	}

	const messages = await getMessages()

	return (
		<html lang={locale} suppressHydrationWarning>
			<body
				className={`${inter.variable} ${bebasNeue.variable} ${jetbrainsMono.variable} font-sans`}
			>
				<NextIntlClientProvider messages={messages}>
					<ThemeProvider
						attribute="class"
						defaultTheme="dark"
						enableSystem
						disableTransitionOnChange
					>
						{children}
					</ThemeProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	)
}
