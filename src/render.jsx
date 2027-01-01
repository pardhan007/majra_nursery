import { renderToStaticMarkup } from 'react-dom/server'
import App from './App'
import { business as b, pages, origin } from './data'
function graph(path) {
  const url = origin + path
  const store = { '@id': origin + '/#nursery' }
  const site = { '@id': origin + '/#website' }
  const page = pages[path]
  const crumbs = { '@id': url + '#breadcrumbs' }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...store,
        '@type': 'GardenStore',
        name: b.name,
        alternateName: b.hindiName,
        url: origin + '/',
        logo: origin + '/icon.png',
        description:
          'Wholesale and retail plant nursery in Uncha Majra, Pataudi, offering palms, fruit trees, flowering plants and planters.',
        telephone: b.phone,
        hasMap: b.mapsUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.street,
          addressLocality: b.city,
          addressRegion: b.region,
          postalCode: b.postalCode,
          addressCountry: 'IN',
        },
        geo: { '@type': 'GeoCoordinates', latitude: b.latitude, longitude: b.longitude },
        openingHours: 'Mo-Su 07:00-19:00',
      },
      { ...site, '@type': 'WebSite', name: b.name, url: origin + '/', publisher: store },
      {
        '@id': url + '#webpage',
        '@type': path === '/contact' ? 'ContactPage' : path === '/plants' ? 'CollectionPage' : 'WebPage',
        url,
        name: page.title,
        description: page.description,
        isPartOf: site,
        about: store,
        ...(path === '/' ? {} : { breadcrumb: crumbs }),
      },
      ...(path === '/'
        ? []
        : [
            {
              ...crumbs,
              '@type': 'BreadcrumbList',
              itemListElement: ['/', path].map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: pages[p].label,
                item: origin + p,
              })),
            },
          ]),
    ],
  }
}
function metadata(path) {
  if (!Object.hasOwn(pages, path))
    return (
      <>
        <title>Page not found | Majra Nursery</title>
        <meta name="robots" content="noindex" />
      </>
    )
  const { title, description } = pages[path]
  const url = origin + path
  const image = origin + '/images/majra-nursery.jpg'
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={b.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content="Illustration of palms along a greenhouse path" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph(path)).replaceAll('<', '\\u003c') }}
      />
    </>
  )
}
export function render(template, path) {
  return template
    .replace('<!--metadata-->', () => renderToStaticMarkup(metadata(path)))
    .replace('<!--content-->', () => renderToStaticMarkup(<App path={path} />))
}
