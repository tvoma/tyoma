import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata = {
  	metadataBase: new URL('https://tyoma.co'),
  	title: 'Tyoma - Fullstack Software Developer based in France',
  	description: 'Fullstack Software Developer based in France. JavaScript / TypeScript developer. React / Next.js Expert.',
  	openGraph: {
		title: 'Tyoma - Fullstack Software Developer',
		description: 'Fullstack Software Developer based in France. React / Next.js Expert.',
		url: 'https://tyoma.co',
		siteName: "Tyoma",
		locale: 'en_GB',
		type: 'website',
	},
  	twitter: {
		card: 'summary_large_image',
		title: 'Tyoma - Fullstack Software Developer',
		description: 'Fullstack Software Developer based in France. React / Next.js Expert.'
	},
}

export default function RootLayout({ children }) {
	const classList = [GeistMono.variable, GeistSans.variable].join(' ')

	return (
		<html lang='en' className={ classList }>
			<body>{ children }</body>
		</html>
	)
}
