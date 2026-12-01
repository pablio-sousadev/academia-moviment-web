import { ACADEMIA_DATA } from '@/data/academia';

export function JsonLd() {
  const { marca, endereco } = ACADEMIA_DATA;
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://academiamoviment.com.br';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    name: `${marca.nome} | ${marca.assinatura}`,
    description:
      'Academia MVT Moviment no Centro de Santo Antônio do Descoberto - GO. Musculação completa LionPRO, área cardio Matrix e planos anuais a partir de R$ 89,99/mês.',
    url: siteUrl,
    telephone: '+55-61-98294-8112',
    priceRange: 'R$ 89,99+',
    sameAs: [marca.instagramUrl],
    image: `${siteUrl}/images/salao-moviment.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: endereco.linhaPrincipal,
      addressLocality: 'Santo Antônio do Descoberto',
      addressRegion: 'GO',
      postalCode: endereco.cep,
      addressCountry: 'BR',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '05:00',
        closes: '23:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '12:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '16:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '09:00',
        closes: '13:00',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
