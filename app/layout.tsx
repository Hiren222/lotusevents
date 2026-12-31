import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const SITE_TITLE = 'lotus Event (लोटस इवेंट) | Event Planner in Kalher, Maharashtra';
const SITE_DESCRIPTION =
  'Celebrate with lotus Event (लोटस इवेंट) in Durgesh Park, Kalher, Maharashtra 421302. Open 24 hours for custom birthday decor, baby showers, engagement setups, haldi & mehndi decor. Rated 5.0★ on Google (12 reviews).';
const APP_URL = process.env.APP_URL || undefined;

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'lotus Event',
    'लोटस इवेंट',
    'lotus Event Kalher',
    'event planner Kalher',
    'event planner Durgesh Park Kalher',
    'birthday decoration Kalher',
    'baby shower decor Kalher',
    'engagement decoration Kalher',
    'haldi mehndi setup Kalher',
    'balloon and floral decor Bhiwandi Thane',
  ],
  ...(APP_URL ? { metadataBase: new URL(APP_URL) } : {}),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'lotus Event',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'lotus Event',
  alternateName: 'लोटस इवेंट',
  description: SITE_DESCRIPTION,
  telephone: '+91-76667-88537',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Room no. 03, Sai Sadan building B. Wing, near Vineet Enterprises, Durgesh Park',
    addressLocality: 'Kalher',
    addressRegion: 'Maharashtra',
    postalCode: '421302',
    addressCountry: 'IN',
  },
  areaServed: ['Kalher', 'Durgesh Park', 'Bhiwandi', 'Thane'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '12',
    bestRating: '5',
    worstRating: '1',
  },
  priceRange: '₹₹',
  ...(APP_URL ? { url: APP_URL } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-white font-sans text-[#1F2937] antialiased selection:bg-[#FDECEC] selection:text-[#1F2937]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />
        {children}
      </body>
    </html>
  );
}
