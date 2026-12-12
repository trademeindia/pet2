import type { KnowledgeEntry, LanguageConfig } from './types'

export const LANGUAGES: LanguageConfig[] = [
  { code: 'en', name: 'English', nativeName: 'English', ttsCode: 'en-US' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', ttsCode: 'es-US' },
]

export const knowledgeBase: KnowledgeEntry[] = [
  {
    topic: 'doggiedips_overview',
    keywords: ['doggiedips', 'doggie dips and chips', 'about', 'company', 'brand', 'who', 'what is', 'pet store', 'loveland'],
    content: 'Doggie Dips and Chips is a pet store located at 265 E. 29th St. Unit C, Loveland, CO 80538. We have been serving pets and their owners since 1999. We offer self-service bathing, nail trimming, dog food and treats, cat products, an in-house bakery, supplements, toys, and apparel.',
    page: '/',
  },
  {
    topic: 'self_service_bath',
    keywords: ['self service bath', 'bathing', 'bath', 'self-service', 'elevator tub', 'shampoo'],
    content: 'Our self-service bathing is first come, first serve with electronic elevator tubs. Shampoo, conditioner, brushes, towels, and force-air dryers are supplied, and staff cleans up all mess after bathing. The price is $20 per pet. No appointment is necessary, but all baths must be completed 30 minutes before the store closes.',
    page: '/',
  },
  {
    topic: 'nail_trimming',
    keywords: ['nail trim', 'nail trimming', 'nails', 'clipping', 'groomer'],
    content: 'Nail trimming is provided twice a week by a professional groomer: Tuesday evenings from 3:00 to 7:00 PM and Thursday afternoons from 1:00 to 3:00 PM. No appointments necessary. The price is $18 per pet. Additional ear cleaning is $6 per pet and anal gland expressing is $18 per pet.',
    page: '/',
  },
  {
    topic: 'dog_food_treats',
    keywords: ['dog food', 'treats', 'food', 'nutrition', 'dry food', 'canned food', 'raw food'],
    content: 'We carry nutritionally outstanding dog food — dry, canned, freeze-dried, dehydrated, and raw. All food and treats are free of corn, wheat, soy, and animal by-products. Food brands include NW Naturals, First Mate, Fromm, Grandma Lucy\'s, Primal, Stella & Chewy\'s, Zignature, Dave\'s Pet Food, Weruva, Kaskis, Honest Kitchen, Taste of the Wild, Farmina, Pulsar, Rockster, NutriSource, Open Farm, and Answers Pet Food. Treat brands include No Hide, Mountain Plains, Fresh Pet, Bark N Big, Cloud Star, Stella & Chewy\'s, Fruitables, Honest Kitchen, Buddy Biscuits, Sam\'s Yams, Earth Buddy, Real Meat Pet Foods, Plato Pet Treats, Bear and the Rat, Tuesdays, and Belly Rubs. If we do not have something, we can probably special order it with no extra charge.',
    page: '/',
  },
  {
    topic: 'cat_products',
    keywords: ['cat food', 'cat litter', 'cat toys', 'feline', 'kitty'],
    content: 'We carry a wide variety of cat food, treats, litter, and toys for kittens, seniors, and cats with food allergies. Food brands include Fussie Cat, Stella & Chewy\'s, Dave\'s, Tiki Cat, Weruva, NutriSource, Farmina, Open Farm, FirstMate, Nature\'s Logic, Fromm, and Kasiks. Treats include Belly Rubs, Stella & Chewy\'s, Tiki Cat, and Fresh. Litter includes Boxiecat, Dr. Elsey\'s, and Nature\'s Logic. Toys include Meowijuana, Goli, Go Cat, Yeowww!, Sticky Paws, Doc and Phoebe, and Messy Cat. If we do not have something, we can probably special order it with no extra charge.',
    page: '/',
  },
  {
    topic: 'bakery',
    keywords: ['bakery', 'dog treats', 'baked treats', 'birthday cake', 'human grade'],
    content: 'Our in-house bakery offers fresh baked dog treats made with human-grade ingredients. Treats contain no corn, soy, wheat, preservatives, added sugar, salt, or artificial flavors. Nine standard flavors include Peanut Butter Puppers, Texas T-bone, Pumpkin Spice, Monkey Bars, Peanut Butter Carob, Honey Vanilla, Peach, Blueberry, and Apple Cinnamon. Limited holiday treats such as cranberry and eggnog are also offered. Biscuits are available in bulk or prepackaged half/one-pound bags. We also sell birthday and "gotcha day" cakes coated in pet-safe carob and yogurt drizzle.',
    page: '/',
  },
  {
    topic: 'supplements_toys_apparel',
    keywords: ['supplements', 'toys', 'apparel', 'joint', 'skin', 'coat', 'life jacket', 'booties'],
    content: 'We carry joint, gut, skin, and coat supplements plus toys and apparel for your pet. Supplement brands include Sentry, Plaque Off, NaturVet, All American Canine, Earth Bath, Herb Smith, Earth Buddy, PetSafe, Aroma Paws, Ultra Oil, Microcyn, Nature\'s Specialties, Presidio, Simple Solution, Cedarcide, Animal Essentials, FURminator, Zymox, Bark Potty, Snout Soother, Arc Naturals, Pill Buddy, TropiClean, Connectin In Clover, and Fooey. We also stock toys from Fluff and Tuff, Mammoth, Molly Mutt, West Paw, Multipet, Messy Mutts, Kong, Outward Hound, and Snoozer, plus apparel from Cycledog, Buckle Down, Rex Specs, Kurgo, No Pull, Outward Hound, Ultra Paws, Eurodog, and Timberwolf.',
    page: '/',
  },
  {
    topic: 'contact',
    keywords: ['contact', 'address', 'location', 'phone', 'email', 'reach', 'hours', 'open'],
    content: 'You can contact Doggie Dips and Chips at: Address - 265 E. 29th St. Unit C, Loveland, CO 80538. Phone - (970) 461-1109. We are open Monday through Saturday 10:00 AM to 7:00 PM and Sunday 11:00 AM to 5:00 PM.',
    page: '/',
  },
  {
    topic: 'hours',
    keywords: ['hours', 'open', 'closed', 'when', 'schedule', 'time'],
    content: 'Doggie Dips and Chips is open Monday through Saturday from 10:00 AM to 7:00 PM, and Sunday from 11:00 AM to 5:00 PM.',
    page: '/',
  },
  {
    topic: 'pricing',
    keywords: ['price', 'cost', 'how much', 'rates', 'fee', 'charge', '$20', '$18', '$6'],
    content: 'Our prices: Self-service bathing is $20 per pet. Nail trimming is $18 per pet. Ear cleaning is $6 per pet. Anal gland expressing is $18 per pet. Food, treats, bakery items, supplements, toys, and apparel vary by item. If we do not have something, we can probably special order it with no extra charge.',
    page: '/',
  },
  {
    topic: 'greeting',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening'],
    content: 'Hello there! I am Barkley, your Doggie Dips and Chips assistant! I know everything about our pet store in Loveland, Colorado — self-service bathing, nail trimming, dog food, cat products, bakery treats, toys, and more. How can I help you today?',
  },
  {
    topic: 'thanks',
    keywords: ['thank', 'thanks', 'thank you', 'appreciate'],
    content: 'You are welcome! I am always here to help you and your furry friends. Is there anything else you would like to know about Doggie Dips and Chips?',
  },
  {
    topic: 'goodbye',
    keywords: ['bye', 'goodbye', 'see you', 'later', 'quit', 'close'],
    content: 'It was great chatting with you! Remember, at Doggie Dips and Chips, we have been caring for pets since 1999. Come back anytime you need pet supplies or bathing services. Bye bye!',
  },
  {
    topic: 'who_are_you',
    keywords: ['who are you', 'your name', 'what are you', 'bot', 'ai', 'assistant', 'barkley'],
    content: 'I am Barkley, the Doggie Dips and Chips talking dog assistant! I am here to help you navigate our website, answer questions about our products and services, and guide you to find what your furry companions need. Just ask me anything!',
  },
]

export const GREETING_MESSAGES = [
  "Hello! I'm Barkley, your Doggie Dips and Chips assistant! Ask me anything about our pet store!",
  "Hey there! I'm Barkley! I know all about Doggie Dips and Chips in Loveland, CO. What would you like to know?",
  "Welcome to Doggie Dips and Chips! I'm Barkley, your friendly assistant. How can I help you and your pet today?",
]

export const FALLBACK_RESPONSES = [
  "Hmm, I'm not quite sure about that, but I'd love to help! Try asking me about our self-service bath, nail trimming, dog food, cat products, bakery treats, or our location in Loveland, CO!",
  "Woof! That's a tricky one. I know all about Doggie Dips and Chips products, services, and hours. What specific topic interests you?",
  "I'd love to help with that! I'm best at answering questions about our pet store products, services, prices, and company info. What would you like to know?",
]
