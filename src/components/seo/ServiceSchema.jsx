import { Helmet } from 'react-helmet-async';

/**
 * Service JSON-LD schema for individual service pages.
 */
export default function ServiceSchema({ service }) {
  if (!service) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.fullDesc,
    url: `https://weatherguardcoating.ca/services/${service.slug}`,
    image: `https://weatherguardcoating.ca${service.image}`,
    provider: {
      '@type': 'LocalBusiness',
      '@id': 'https://weatherguardcoating.ca/#business',
      name: 'Weather Guard Coating',
      url: 'https://weatherguardcoating.ca',
      telephone: '+18443201928',
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
