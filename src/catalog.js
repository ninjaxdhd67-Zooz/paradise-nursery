const photos = import.meta.glob('./assets/plants/*.webp', {
  eager: true,
  import: 'default',
})

export const categories = [
  {
    id: 'easy-care',
    name: 'Easy Care',
    description: 'Adaptable favorites for first-time plant parents.',
    plants: [
      ['snake-plant', 'Snake Plant', 1800, 'Tall, patterned leaves that need little watering.'],
      ['zz-plant', 'ZZ Plant', 2200, 'Glossy, upright stems that tolerate lower light.'],
      ['golden-pothos', 'Golden Pothos', 1600, 'A trailing vine with splashes of gold and green.'],
      ['heartleaf-philodendron', 'Heartleaf Philodendron', 1900, 'Soft, heart-shaped leaves on easygoing vines.'],
      ['cast-iron-plant', 'Cast Iron Plant', 2600, 'Broad, deep-green leaves that handle shade well.'],
      ['chinese-evergreen', 'Chinese Evergreen', 2400, 'Silvery patterned foliage with a tidy, full shape.'],
    ],
  },
  {
    id: 'statement-plants',
    name: 'Statement Plants',
    description: 'Bold leaves, striking silhouettes, and room-filling color.',
    plants: [
      ['monstera', 'Monstera Deliciosa', 3400, 'Large, naturally split leaves with a tropical look.'],
      ['fiddle-leaf-fig', 'Fiddle Leaf Fig', 4200, 'Broad, violin-shaped leaves on an upright stem.'],
      ['rubber-plant', 'Burgundy Rubber Plant', 3200, 'Thick, glossy leaves with deep burgundy tones.'],
      ['bird-of-paradise', 'Bird of Paradise', 4600, 'Tall stems and sweeping, paddle-shaped leaves.'],
      ['swiss-cheese-vine', 'Swiss Cheese Vine', 2700, 'A climbing vine with delicate, perforated leaves.'],
      ['rattlesnake-calathea', 'Rattlesnake Calathea', 2900, 'Wavy patterned leaves with rich purple undersides.'],
    ],
  },
  {
    id: 'succulents',
    name: 'Succulents',
    description: 'Small plants that thrive on sunny windowsills.',
    plants: [
      ['aloe-vera', 'Aloe Vera', 1400, 'Fleshy, upright leaves arranged in a rosette.'],
      ['jade-plant', 'Jade Plant', 1700, 'Rounded, glossy leaves on branching stems.'],
      ['zebra-haworthia', 'Zebra Haworthia', 1200, 'A compact rosette of ridged, striped leaves.'],
      ['echeveria', 'Echeveria', 1300, 'A low-growing rosette with dusty blue-green leaves.'],
      ['burros-tail', 'Burro’s Tail', 2000, 'Plump, overlapping leaves that cascade over the pot.'],
      ['string-of-pearls', 'String of Pearls', 2100, 'Slender trailing stems dotted with bead-like leaves.'],
    ],
  },
].map((category) => ({
  ...category,
  plants: category.plants.map(([id, name, priceCents, description]) => ({
    id, name, priceCents, description, image: photos[`./assets/plants/${id}.webp`],
  })),
}))

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
export const formatPrice = (cents) => currency.format(cents / 100)
