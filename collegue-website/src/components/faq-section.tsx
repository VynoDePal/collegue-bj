'use client'

import { useTranslations } from 'next-intl'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion'
import { motion } from 'framer-motion'

const faqKeys = ['q1', 'q2', 'q3', 'q4', 'q5'] as const

export function FAQSection() {
	const t = useTranslations('FAQ')

	return (
		<section className="bg-muted/20 px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
			<div className="mx-auto max-w-3xl">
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
				</motion.div>

				<motion.div
					className="mt-16"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.1 }}
				>
					<Accordion type="single" collapsible className="w-full">
						{faqKeys.map((key) => (
							<AccordionItem key={key} value={key}>
								<AccordionTrigger className="text-left text-base font-semibold tracking-wide hover:text-primary transition-colors">
									{t(`items.${key}.question`)}
								</AccordionTrigger>
								<AccordionContent className="text-muted-foreground/80 leading-relaxed">
									{t(`items.${key}.answer`)}
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</motion.div>
			</div>
		</section>
	)
}
