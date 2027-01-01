export const origin = 'https://majra-nursery.vercel.app'
export const business = {
  name: 'Majra Nursery',
  hindiName: 'माजरा नर्सरी',
  hindiTagline: 'आपके गार्डन का सपना यहाँ पूरा होता है।',
  street: 'Bilaspur - Pataudi Rd, Uncha Majra',
  city: 'Pataudi',
  region: 'Haryana',
  postalCode: '122503',
  phone: '+919813220445',
  mapsUrl: 'https://maps.app.goo.gl/s8KcVCugQ7kF14vJ9',
  instagram: 'https://www.instagram.com/majra_nursery445',
  latitude: 28.3106383,
  longitude: 76.8152507,
  hours: '7 AM – 7 PM daily',
}
export const address = `${business.street}, ${business.city}, Gurugram, ${business.region} ${business.postalCode}`
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${business.latitude},${business.longitude}`
export const whatsapp = (text = 'Hello Majra Nursery, I found your website and have a plant enquiry.') =>
  'https://wa.me/' + business.phone.slice(1) + '?text=' + encodeURIComponent(text)

// Owner-confirmed figures. Keep inventory and customer totals current.
export const stats = [
  { value: 15, label: 'Years of growing' },
  { value: 500, label: 'Plant varieties' },
  { value: 10, label: 'Acres of nursery' },
  { value: 25000, label: 'Happy gardens' },
  { value: 100000, label: 'Plants in stock' },
]

export const pages = {
  '/': {
    label: 'Home',
    title: 'Majra Nursery | Plant Nursery in Uncha Majra, Pataudi',
    description:
      'Explore palms, roses, fruit trees and planters at Majra Nursery in Uncha Majra, Haryana. Check availability, call the nursery or get directions from Pataudi.',
  },
  '/plants': {
    label: 'Our plants',
    title: 'Plants & Planters in Pataudi | Majra Nursery',
    description:
      'Compare palms, indoor plants, flowering shrubs, fruit trees and pots. See what to ask before choosing plants and check availability with Majra Nursery.',
  },
  '/contact': {
    label: 'Visit us',
    title: 'Contact & Directions | Majra Nursery, Uncha Majra',
    description:
      'Find Majra Nursery on Bilaspur - Pataudi Road in Uncha Majra, Haryana 122503. Check opening hours, call, ask about wholesale orders or plan your route.',
  },
}
export const categories = [
  [
    'palms',
    'Palms',
    8,
    'Ask about areca, foxtail, bottle and fan palms. For a balcony, measure the space above the pot as well as the width available for the fronds.',
  ],
  [
    'flowers',
    'Flowering plants',
    5,
    'Looking for roses, bougainvillea or hibiscus? Tell us how much direct sun the spot gets and when you would like to see flowers. Seasonal choices vary.',
  ],
  [
    'fruit',
    'Fruit trees',
    9,
    'Ask about mango, citrus, guava and pomegranate. Mention whether you plan to grow in the ground or in a container, and ask about mature size and grafting.',
  ],
  [
    'foliage',
    'Foliage plants',
    2,
    'For an indoor plant, share a photo of your room in daylight. Include the nearest window and tell us how far from it the plant will sit.',
  ],
  [
    'trees',
    'Ornamental trees',
    6,
    'For avenue trees or a bamboo screen, measure the length of the boundary, look for overhead wires and note the width of the planting strip.',
  ],
  [
    'topiary',
    'Bonsai & topiary',
    14,
    'Compare braided stems and clipped shapes for patios and entrances. Ask how often your chosen plant needs trimming and where to keep it.',
  ],
  [
    'pots',
    'Pots & planters',
    1,
    'Bring the diameter and depth of your current pot. Ask about terracotta, ceramic and fibre options, drainage holes and matching saucers.',
  ],
  [
    'seedlings',
    'Saplings & seedlings',
    3,
    'For a school garden, farmhouse or housing society, send the quantity, preferred plant height and planting date so we can check matching batches.',
  ],
].map(([id, title, image, text]) => ({ id, title, image, text }))

export const gallery = [
  'Shelves of colourful pots and planters',
  'Palm in a rectangular planter',
  'Greenhouse benches with rows of seedlings',
  'Tall plants in grow bags',
  'Red, pink and yellow roses in pots',
  'Rows of ornamental trees',
  'Palms beside a gardener',
  'Palm crowns against a blue sky',
  'Mango and citrus plants along a path',
  'Sunlit greenhouse path lined with palms',
  'Hindi nursery sign',
  'Labelled palms in pots',
  'Pots and flowering plants outside a garden shop',
  'Braided topiary in a terracotta pot',
  'Illustrated Majra Nursery entrance',
  'Bougainvillea and mixed foliage',
]
