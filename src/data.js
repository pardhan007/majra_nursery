// All site content lives here so it can be updated without touching layout code.

export const business = {
  name: 'Majra Nursery',
  hindiName: 'माजरा नर्सरी',
  tagline: 'Your garden dream comes true here.',
  hindiTagline: 'आपके गार्डन का सपना यहाँ पूरा होता है।',
  address: ['Majra Nursery, Uncha Majra, Pataudi', 'Gurugram, Haryana 122503'],
  phones: ['9813220445'],
  whatsapp: '919813220445',
  // TODO: confirm opening hours with the nursery.
  hours: [
    ['Monday – Sunday', '7:00 AM – 7:00 PM'],
    // ['Sunday', '9:00 AM – 6:00 PM'],
  ],
  mapQuery: 'Majra Nursery, Uncha Majra, Pataudi, Haryana 122503',
  mapsUrl: 'https://maps.app.goo.gl/t6jYvDhNheCuz3Gc9',
  instagram: 'https://www.instagram.com/majra_nursery445',
}

// TODO: replace with the real figures once provided.
export const stats = [
  { value: 15, suffix: '+', label: 'years of growing' },
  { value: 500, suffix: '+', label: 'plant varieties' },
  { value: 10, suffix: '+', label: 'acres of nursery' },
  { value: 25, suffix: 'K+', label: 'happy gardens' },
  { value: 1, suffix: 'L+', label: 'plants in stock' },
]

const p = (n) => `/photos/p${String(n).padStart(2, '0')}.jpg`

export const categories = [
  {
    title: 'Palms',
    text: 'Areca, Foxtail, Bottle, Fan and Royal palms, from table size to landscape height.',
    img: p(12),
  },
  {
    title: 'Flowering plants',
    text: 'Roses in every colour, bougainvillea, hibiscus and seasonal blooms.',
    img: p(5),
  },
  {
    title: 'Fruit plants',
    text: 'Grafted mango, citrus, guava and pomegranate that fruit early.',
    img: p(9),
  },
  {
    title: 'Indoor & foliage',
    text: 'Shade-loving plants for homes, offices and balconies.',
    img: p(10),
  },
  {
    title: 'Ornamental trees',
    text: 'Avenue trees, bamboo and screening plants for farms and societies.',
    img: p(6),
  },
  {
    title: 'Bonsai & topiary',
    text: 'Shaped and braided specimens that become the centrepiece of a garden.',
    img: p(14),
  },
  {
    title: 'Pots & planters',
    text: 'Ceramic, fibre and terracotta pots in every size and colour.',
    img: p(1),
  },
  {
    title: 'Saplings & seedlings',
    text: 'Healthy greenhouse-raised stock for bulk and landscape orders.',
    img: p(3),
  },
]

export const features = [
  {
    icon: 'leaf',
    title: 'Grown by us',
    text: 'Most plants are raised in our own greenhouses, so they are used to the local climate.',
  },
  {
    icon: 'truck',
    title: 'Bulk & delivery',
    text: 'Supply for farmhouses, societies, schools and landscape projects across Gurugram and nearby.',
  },
  {
    icon: 'chat',
    title: 'Honest advice',
    text: 'Tell us about your space and we will suggest plants that will actually thrive there.',
  },
  {
    icon: 'tag',
    title: 'Nursery prices',
    text: 'Buy straight from the grower, without the showroom markup.',
  },
]

export const gallery = [
  { src: p(15), alt: 'Majra Nursery entrance gate' },
  { src: p(5), alt: 'Rows of red, pink and yellow rose plants' },
  { src: p(2), alt: 'Red lipstick palm in a planter' },
  { src: p(12), alt: 'Labelled palms: Areca, Foxtail, Bottle and Fan palm' },
  { src: p(16), alt: 'Bougainvillea and flowering plants' },
  { src: p(8), alt: 'Royal palms against the sky' },
  { src: p(10), alt: 'Greenhouse walkway lined with palms and crotons' },
  { src: p(4), alt: 'Tall bamboo plants in grow bags' },
  { src: p(9), alt: 'Mango and citrus fruit plants' },
  { src: p(13), alt: 'Majra Nursery pots and flowers shop' },
  { src: p(14), alt: 'Braided ficus topiary in a terracotta pot' },
  { src: p(3), alt: 'Greenhouse benches of seedlings' },
  { src: p(7), alt: 'Our team among areca palms' },
  { src: p(6), alt: 'Ornamental trees in grow bags' },
  { src: p(1), alt: 'Shelves of colourful pots and planters' },
  { src: p(11), alt: 'Majra Nursery signboard with phone numbers' },
]

export const photos = { hero: p(15), shop: p(13), team: p(7), sign: p(11), path: p(10) }
