// Edit this file to change animals, stories and site details.

const IMAGES = {
  heroDogCat: 'images/hero_dog_cat.jpg',
  dogZara: 'images/dog_zara.jpg',
  catMehru: 'images/cat_mehru.jpg',
  dogShero: 'images/dog_shero.jpg',
  catLuna: 'images/cat_luna.jpg',
  successHome: 'images/success_story_home.jpg',
};

const QUETTA_CENTER = { lat: 30.1798, lng: 66.975 };

const QUETTA_NEIGHBORHOODS = [
  { name: 'Jinnah Road', lat: 30.1972, lng: 67.0114 },
  { name: 'Zarghoon Road', lat: 30.1935, lng: 67.0298 },
  { name: 'Model Town', lat: 30.2098, lng: 67.0289 },
  { name: 'Satellite Town', lat: 30.1745, lng: 67.0258 },
  { name: 'Brewery Road', lat: 30.1818, lng: 66.9685 },
  { name: 'Sariab Road', lat: 30.1394, lng: 66.9964 },
  { name: 'Cantt Area', lat: 30.2202, lng: 67.0132 },
  { name: 'Chiltan Housing', lat: 30.1566, lng: 66.9788 },
  { name: 'Samungli Road', lat: 30.2054, lng: 66.9612 },
  { name: 'Shahbaz Town', lat: 30.1886, lng: 67.0432 },
  { name: 'Hanna Road', lat: 30.2368, lng: 67.0585 },
];

const VOLUNTEER_AREAS = [
  'Animal care',
  'Feeding and cleaning',
  'Transportation',
  'Photography',
  'Adoption support',
  'Rescue assistance',
];

const DONATION_PURPOSES = [
  'Animal Food',
  'Medical Treatment',
  'Shelter Maintenance',
  'Rescue Operations',
  'General Fund',
];

const DEFAULT_SITE_SETTINGS = {
  orgName: 'Quetta Paws',
  tagline: 'Every Paw Deserves a Home.',
  email: 'raisanimuqaddas@gmail.com',
  phone: '+92 (contact via email for rescue coordination)',
  address: 'Quetta, Balochistan, Pakistan',
  mission:
    'Quetta Paws exists to rescue, rehabilitate, and responsibly rehome abandoned, injured, and stray cats and dogs across Quetta, Balochistan. Every decision centers on animal health, dignity, transparency, and lifelong care.',
  vision:
    'A compassionate Balochistan where every cat and dog is treated with kindness, receives timely veterinary care, and has a safe place to belong.',
  shelterHours: 'Visiting by scheduled adoption appointment — Quetta, Balochistan',
  noticeText:
    'Rescue response depends on volunteer availability and local veterinary capacity. In critical emergencies, please also contact the nearest licensed veterinary clinic immediately.',
  bankDetails:
    'Online payment gateway integration is pending merchant configuration. Verified offline transfers and in-kind food/medical support can be coordinated directly via raisanimuqaddas@gmail.com.',
  paymentGatewayConfigured: false,
  socialLinks: {
    instagram: '',
    facebook: '',
    x: '',
    youtube: '',
  },
};

const SAMPLE_ANIMALS = [
  {
    docId: 'QP-DOG-001',
    animalId: 'QP-DOG-001',
    name: 'Zara (Sample)',
    species: 'Dog',
    photos: [IMAGES.dogZara, IMAGES.heroDogCat],
    age: '2 years',
    ageGroup: 'Adult',
    gender: 'Female',
    breed: 'Mixed Local Shepherd',
    color: 'Brown & White',
    personality: 'Calm, observant, gentle with quiet households, walks well on a loose leash.',
    rescueDate: '2026-10-12',
    rescueLocation: 'Zarghoon Road, Quetta',
    medicalCondition: 'Recovered from mild paw abrasion; healthy weight and bright coat.',
    vaccinationStatus: 'Up to Date',
    sterilizationStatus: 'Sterilized',
    adoptionStatus: 'Available',
    approvedForAdoption: true,
    featured: true,
    isSample: true,
    description:
      'Sample demonstration profile: Zara is a gentle two-year-old mixed-breed dog who settles peacefully near sunlit windows and enjoys calm evening walks.',
    rescueStory:
      'Found resting near a courtyard gate off Zarghoon Road with a minor paw injury. After veterinary cleaning, vaccination, and quiet foster recovery, Zara regained her confidence and is ready for a permanent indoor/walled-courtyard home.',
  },
  {
    docId: 'QP-CAT-001',
    animalId: 'QP-CAT-001',
    name: 'Mehru (Sample)',
    species: 'Cat',
    photos: [IMAGES.catMehru, IMAGES.catLuna],
    age: '1.5 years',
    ageGroup: 'Young',
    gender: 'Female',
    breed: 'Domestic Shorthair',
    color: 'Ginger & White',
    personality: 'Affectionate, composed, loves warm windowsills and gentle brushing.',
    rescueDate: '2026-10-28',
    rescueLocation: 'Model Town, Quetta',
    medicalCondition: 'Healthy, dewormed, litter-trained, complete vaccinations.',
    vaccinationStatus: 'Up to Date',
    sterilizationStatus: 'Sterilized',
    adoptionStatus: 'Available',
    approvedForAdoption: true,
    featured: true,
    isSample: true,
    description:
      'Sample demonstration profile: Mehru is a poised ginger-and-white domestic cat who thrives in calm indoor environments and appreciates predictable daily routines.',
    rescueStory:
      'Reported by a resident in Model Town after lingering outside in chilly autumn evenings. She adjusted quickly to indoor life and loves resting beside potted herbs in afternoon sun.',
  },
  {
    docId: 'QP-DOG-002',
    animalId: 'QP-DOG-002',
    name: 'Shero (Sample)',
    species: 'Dog',
    photos: [IMAGES.dogShero, IMAGES.dogZara],
    age: '5 months',
    ageGroup: 'Puppy/Kitten',
    gender: 'Male',
    breed: 'Mixed Terrier Blend',
    color: 'Cream',
    personality: 'Curious, hopeful, eager to learn basic cues, enjoys gentle play.',
    rescueDate: '2026-11-18',
    rescueLocation: 'Brewery Road, Quetta',
    medicalCondition: 'First vaccine series completed; booster scheduled next month.',
    vaccinationStatus: 'Partial',
    sterilizationStatus: 'Too Young',
    adoptionStatus: 'Available',
    approvedForAdoption: true,
    featured: true,
    isSample: true,
    description:
      'Sample demonstration profile: Shero is a sweet cream-coated puppy looking for a patient family ready to continue his training, nutrition, and scheduled booster vaccines.',
    rescueStory:
      'Brought in from near Brewery Road after being separated from his litter. He warmed up immediately to blankets, regular meals, and quiet human companionship.',
  },
  {
    docId: 'QP-CAT-002',
    animalId: 'QP-CAT-002',
    name: 'Luna (Sample)',
    species: 'Cat',
    photos: [IMAGES.catLuna, IMAGES.catMehru],
    age: '4 months',
    ageGroup: 'Puppy/Kitten',
    gender: 'Female',
    breed: 'Domestic Shorthair',
    color: 'Grey & White',
    personality: 'Soft-spoken, curious, loves cozy blankets and sunlit wooden benches.',
    rescueDate: '2026-12-03',
    rescueLocation: 'Satellite Town, Quetta',
    medicalCondition: 'Clear eyes and healthy appetite; completing initial kitten checkups.',
    vaccinationStatus: 'Partial',
    sterilizationStatus: 'Too Young',
    adoptionStatus: 'Available',
    approvedForAdoption: true,
    featured: true,
    isSample: true,
    description:
      'Sample demonstration profile: Luna is a calm grey-and-white kitten ready for a safe indoor-only home where she can grow with regular veterinary care.',
    rescueStory:
      'Rescued from a quiet stairwell in Satellite Town during a cold morning. She quickly learned to use a litter tray and loves curling up beside volunteers during afternoon feedings.',
  },
];

const SAMPLE_STORIES = [
  {
    docId: 'story-sample-1',
    animalName: 'Bano & Kalu (Sample)',
    species: 'Dog',
    title: 'From Cold Courtyard Nights to a Shared Living Room',
    rescuePhoto: IMAGES.heroDogCat,
    adoptionPhoto: IMAGES.successHome,
    rescueSummary:
      'Sample demonstration story illustrating how Quetta Paws documents rescue-to-adoption recovery.',
    recoveryJourney:
      'After six weeks of structured meals, warmth, gentle socialization, and veterinary checkups, both companions learned to trust calmly again.',
    medicalUpdates:
      'Full deworming, anti-rabies vaccination, nutritional recovery, and routine follow-up checks completed before adoption approval.',
    storyDescription:
      'This clearly labeled sample story demonstrates the format Quetta Paws uses for verified recovery journeys. Administrators can edit or remove sample entries anytime and publish real community adoptions.',
    adoptionDate: '2026-11-29',
    adopterQuote:
      'Giving them patience and a quiet corner changed both our routines for the better.',
    published: true,
    isSample: true,
  },
];

const SAMPLE_TESTIMONIALS = [
  {
    docId: 'testi-sample-1',
    authorName: 'Sample Adopter Story',
    roleOrCity: 'Model Town, Quetta',
    quote:
      'The adoption screening felt thoughtful and honest. They made sure we understood vaccinations, nutrition, and indoor safety before bringing our cat home.',
    relation: 'Adopter',
    published: true,
    isSample: true,
  },
  {
    docId: 'testi-sample-2',
    authorName: 'Sample Volunteer Note',
    roleOrCity: 'Satellite Town, Quetta',
    quote:
      'Even two hours of weekend feeding and photography helps give rescued dogs and cats a better chance at being seen by caring families.',
    relation: 'Volunteer',
    published: true,
    isSample: true,
  },
];

