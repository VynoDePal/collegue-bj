'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { Button } from '@/components/ui/button'
import { Globe } from 'lucide-react'

export function LanguageSwitcher() {
	const locale = useLocale()
	const router = useRouter()
	const pathname = usePathname()

	function handleSwitch() {
		const nextLocale: Locale =
			locale === 'en' ? 'fr' : 'en'
		router.replace(pathname, { locale: nextLocale })
	}

	return (
		<Button
			variant="ghost"
			size="sm"
			onClick={handleSwitch}
			className="gap-1.5 text-sm"
			aria-label="Switch language"
		>
			<Globe className="h-4 w-4" />
			{locale.toUpperCase()}
		</Button>
	)
}
