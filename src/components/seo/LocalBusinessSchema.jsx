import { Helmet } from 'react-helmet-async';

const BUSINESS = {
  name: 'Weather Guard Coating',
  phone: '+18443201928',
  phoneDisplay: '(844) 320-1928',
  email: 'WeatherGuardcoating@gmail.com',
  url: 'https://weatherguardcoating.ca',
  priceRange: '$$',
  foundingYear: '1989',
  openingHours: ['Mo-Fr 07:00-17:00', 'Sa 08:00-14:00'],
};

/**
 * LocalBusiness + PaintingContractor JSON-LD schema.
 * Add to App.jsx (renders once, site-wide).
 */
export default function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': `${BUSINESS.url}/#business`,
    name: BUSINESS.name,
    url: BUSINESS.url,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    description:
      'Weather Guard Coating is a trusted painting contractor with 35+ years of experience. We offer residential painting, commercial painting, farm & agricultural painting, and roof coating services.',
    foundingDate: BUSINESS.foundingYear,
    priceRange: BUSINESS.priceRange,
    logo: `${BUSINESS.url}/icon-512.png`,
    image: `${BUSINESS.url}/images/hero-video-thumbnail.webp`,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '08:00',
        closes: '14:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Painting & Coating Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Residential Painting', url: `${BUSINESS.url}/services/residential-painting` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Interior Painting', url: `${BUSINESS.url}/services/interior-painting` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Painting', url: `${BUSINESS.url}/services/commercial-painting` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Farm & Agricultural Painting', url: `${BUSINESS.url}/services/farm-painting` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Barn & Farm Painting', url: `${BUSINESS.url}/services/custom-barn-farm-painting` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Roof Coating', url: `${BUSINESS.url}/services/roof-coating` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Grain Bin Base Sealing', url: `${BUSINESS.url}/services/grain-bin-base-sealing` } },
      ],
    },
    sameAs: [
      'https://www.google.com/maps/place/Weather+Guard+Coating',
      'https://www.facebook.com/profile.php?id=61574512059845',
      'https://www.instagram.com/weatherguardcoating/',
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
