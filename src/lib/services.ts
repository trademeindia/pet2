// Central service catalogue shared by the landing page, store listing and
// individual service (product) pages. Keeping it in one place means an image
// or price can never drift between the three views.

export type FilterKey = 'all' | 'bath' | 'trim' | 'puppy'
export type ServiceCategory = Exclude<FilterKey, 'all'>

/**
 * Resolve a service photo. The images are bundled in /public/services/<id>.jpg
 * so they always load instantly (and offline) instead of relying on a CDN.
 * `w`/`h` are kept for call-site compatibility; CSS object-cover does the crop.
 */
export function pexelsUrl(id: number, _w = 1200, _h = 900): string {
  return `${import.meta.env.BASE_URL}services/${id}.jpg`
}

/** Backwards-compatible alias with a clearer name. */
export const serviceImage = pexelsUrl

export interface ServiceImages {
  /** Headline shot — the most representative image for the service. */
  main: number
  /** Secondary "in action" shot used in galleries. */
  lifestyle: number
  /** Detail / close-up shot used in galleries. */
  detail: number
}

export interface ServiceData {
  id: number
  name: string
  price: string
  duration: string
  tag: string
  category: string
  badge?: string
  filterGroup: ServiceCategory[]
  description: string
  longDescription: string
  rating: string
  reviews: string
  location: string
  inclusions: string[]
  images: ServiceImages
  accentHex: string
}

export const services: ServiceData[] = [
  {
    id: 1,
    name: 'Self-Service Bath',
    price: '$20',
    duration: 'Walk-in',
    tag: 'Bathing',
    category: 'Self-Service Bathing',
    filterGroup: ['bath'],
    description:
      'First come, first serve self-service bathing with electronic elevator tubs. Shampoo, conditioner, brushes, towels, and force-air dryers supplied. Staff cleans up all mess after bathing.',
    longDescription:
      'Our remodeled self-service bathing facility features electronic elevator tubs that raise or lower to your preferred height, making it easier for pets to enter and exit and saving your back. No appointment necessary. Price is $20 per pet and includes shampoo, conditioner, brushes/combs, towels, and force-air dryers. All baths must be completed 30 minutes before the store closes.',
    rating: '5.0',
    reviews: 'Since 1999',
    location: 'Loveland, CO',
    inclusions: [
      'Electronic elevator tub',
      'Shampoo & Conditioner',
      'Brushes & Combs',
      'Towels',
      'Force-air dryers',
      'Staff cleanup after bathing',
      'No appointment necessary',
    ],
    images: { main: 19145895, lifestyle: 6131161, detail: 6816848 },
    accentHex: '#FF6B6B',
  },
  {
    id: 2,
    name: 'Nail Trimming',
    price: '$18',
    duration: 'Walk-in',
    tag: 'Nail Care',
    category: 'Nail Trimming',
    badge: 'Twice Weekly',
    filterGroup: ['trim'],
    description:
      'Quick and safe nail trim provided twice a week by a professional groomer. No appointments necessary. Additional ear cleaning $6 and anal gland expressing $18 per pet.',
    longDescription:
      "Does your pet click when walking? It's time for a nail trim! Our professional groomer provides quick, safe nail trimming twice a week — Tuesday evenings from 3:00 to 7:00 PM and Thursday afternoons from 1:00 to 3:00 PM. No appointments necessary. Add ear cleaning for $6 per pet or anal gland expressing for $18 per pet.",
    rating: '5.0',
    reviews: 'Since 1999',
    location: 'Loveland, CO',
    inclusions: [
      'Professional nail trim',
      'Tuesday 3:00–7:00 PM',
      'Thursday 1:00–3:00 PM',
      'No appointment necessary',
      'Ear cleaning add-on $6',
      'Anal gland expressing add-on $18',
    ],
    images: { main: 17802173, lifestyle: 1436139, detail: 6222967 },
    accentHex: '#2EB8AF',
  },
  {
    id: 3,
    name: 'Dog Food & Treats',
    price: 'Varies',
    duration: 'In Store',
    tag: 'Nutrition',
    category: 'Dog Food & Treats',
    badge: 'Special Order',
    filterGroup: ['bath'],
    description:
      'Nutritionally outstanding dog food — dry, canned, freeze-dried, dehydrated, and raw. All food and treats are free of corn, wheat, soy, and animal by-products. If we do not have it, we can probably special order it with no extra charge.',
    longDescription:
      'At Doggie Dips and Chips we understand each dog\'s nutritional needs are unique. We carry a wide variety of brands to accommodate puppies, seniors, pets with food allergies, and picky eaters. Food brands include NW Naturals, First Mate, Fromm, Grandma Lucy\'s, Primal, Stella & Chewy\'s, Zignature, Dave\'s Pet Food, Weruva, Kaskis, Honest Kitchen, Taste of the Wild, Farmina, Pulsar, Rockster, NutriSource, Open Farm, and Answers Pet Food. Treat brands include No Hide, Mountain Plains, Fresh Pet, Bark N Big, Cloud Star, Stella & Chewy\'s, Fruitables, Honest Kitchen, Buddy Biscuits, Sam\'s Yams, Earth Buddy, Real Meat Pet Foods, Plato Pet Treats, Bear and the Rat, Tuesdays, and Belly Rubs.',
    rating: '5.0',
    reviews: 'Since 1999',
    location: 'Loveland, CO',
    inclusions: [
      'Dry, canned, freeze-dried, dehydrated & raw food',
      'Free of corn, wheat, soy & animal by-products',
      'Special order available, no extra charge',
      'Knowledgeable staff to help you choose',
    ],
    images: { main: 19145874, lifestyle: 19145876, detail: 6131580 },
    accentHex: '#E8A823',
  },
  {
    id: 4,
    name: 'Cat Products',
    price: 'Varies',
    duration: 'In Store',
    tag: 'Feline Care',
    category: 'Cat Products',
    filterGroup: ['trim'],
    description:
      'A wide variety of cat food, treats, litter, and toys for kittens, seniors, and cats with food allergies. Brands include Fussie Cat, Stella & Chewy\'s, Dave\'s, Tiki Cat, Weruva, NutriSource, Farmina, Open Farm, FirstMate, Nature\'s Logic, Fromm, and Kasiks.',
    longDescription:
      'At Doggie Dips and Chips, we recognize that each cat\'s nutritional needs are unique and that feeding cats presents special challenges. We offer a wide variety of brands to accommodate even picky felines. Food brands include Fussie Cat, Stella & Chewy\'s, Dave\'s, Tiki Cat, Weruva, NutriSource, Farmina, Open Farm, FirstMate, Nature\'s Logic, Fromm, and Kasiks. Treats include Belly Rubs, Stella & Chewy\'s, Tiki Cat, and Fresh. Litter includes Boxiecat, Dr. Elsey\'s, and Nature\'s Logic. Toys include Meowijuana, Goli, Go Cat, Yeowww!, Sticky Paws, Doc and Phoebe, and Messy Cat.',
    rating: '5.0',
    reviews: 'Since 1999',
    location: 'Loveland, CO',
    inclusions: [
      'Cat food & treats',
      'Cat litter',
      'Cat toys',
      'Special order available, no extra charge',
    ],
    images: { main: 6131008, lifestyle: 19145899, detail: 6816837 },
    accentHex: '#1A1A1A',
  },
  {
    id: 5,
    name: 'In-House Bakery',
    price: 'Varies',
    duration: 'In Store',
    tag: 'Fresh Baked',
    category: 'Bakery',
    badge: 'Human-Grade',
    filterGroup: ['bath', 'puppy'],
    description:
      'Fresh baked dog treats made with human-grade ingredients. No corn, soy, wheat, preservatives, added sugar, salt, or artificial flavors. Nine standard flavors plus holiday treats and birthday cakes.',
    longDescription:
      'Our bakery offers fresh baked dog treats made with human-grade ingredients. Treats contain no corn, soy, wheat, preservatives, added sugar, salt, or artificial flavors. Nine standard flavors include Peanut Butter Puppers, Texas T-bone, Pumpkin Spice, Monkey Bars, Peanut Butter Carob, Honey Vanilla, Peach, Blueberry, and Apple Cinnamon. Limited holiday treats such as cranberry and eggnog are also offered. Biscuits are available in bulk or prepackaged half/one-pound bags. We also sell birthday and "gotcha day" cakes coated in pet-safe carob and yogurt drizzle, with larger cakes for parties available upon request.',
    rating: '5.0',
    reviews: 'Since 1999',
    location: 'Loveland, CO',
    inclusions: [
      'Human-grade ingredients',
      'No corn, soy, wheat, preservatives, sugar, salt, or artificial flavors',
      'Nine standard flavors',
      'Birthday & gotcha day cakes',
      'Bulk or half/one-pound bags',
    ],
    images: { main: 6131151, lifestyle: 20741414, detail: 8343330 },
    accentHex: '#FF6B6B',
  },
  {
    id: 6,
    name: 'Supplements, Toys & Apparel',
    price: 'Varies',
    duration: 'In Store',
    tag: 'Wellness',
    category: 'Supplements & More',
    filterGroup: ['trim'],
    description:
      'Joint, gut, skin, and coat supplements plus toys and apparel for your pet. Brands include Sentry, NaturVet, Zymox, Kong, Outward Hound, Fluff and Tuff, West Paw, Cycledog, Rex Specs, Kurgo, and many more. If we do not have it, we can probably special order it with no extra charge.',
    longDescription:
      'Food is important for pet health, but pets sometimes need extra help. We carry supplements for joint, gut, skin/coat, and other dietary health. Supplement brands include Sentry, Plaque Off, NaturVet, All American Canine, Earth Bath, Herb Smith, Earth Buddy, PetSafe, Aroma Paws, Ultra Oil, Microcyn, Nature\'s Specialties, Presidio, Simple Solution, Cedarcide, Animal Essentials, FURminator, Zymox, Bark Potty, Snout Soother, Arc Naturals, Pill Buddy, TropiClean, Connectin In Clover, and Fooey. We also stock toys from Fluff and Tuff, Mammoth, Molly Mutt, West Paw, Multipet, Messy Mutts, Kong, Outward Hound, and Snoozer, plus apparel from Cycledog, Buckle Down, Rex Specs, Kurgo, No Pull, Outward Hound, Ultra Paws, Eurodog, and Timberwolf.',
    rating: '5.0',
    reviews: 'Since 1999',
    location: 'Loveland, CO',
    inclusions: [
      'Joint, gut, skin & coat supplements',
      'Toys made in the USA',
      'Apparel, fleece, life jackets, booties, collars & harnesses',
      'Special order available, no extra charge',
    ],
    images: { main: 19145899, lifestyle: 6816837, detail: 6131149 },
    accentHex: '#2EB8AF',
  },
]

export function getServiceById(id: string | number | undefined): ServiceData {
  const found = services.find((s) => String(s.id) === String(id))
  return found ?? services[0]
}
