/**
 * Unified workshops data — single source of truth for:
 * - Landing page carousel (filtered by featured === true)
 * - Workshops page grid (all workshops)
 * 
 * Images live in /public/images/WS/ (served as /images/WS/).
 * 
 * To add a new workshop:
 * 1. Add a new object with id, title, description, image, featured flag
 * 2. Place the image file in /public/images/WS/
 * 3. No JSX changes needed — both pages will automatically include it
 */

export const upcomingWorkshop = {
  id: 'upcoming',
  title: 'Storytelling for Leaders',
  description:
    'A two-day intensive on crafting and delivering narratives that move teams and stakeholders. Limited seats.',
  registerUrl: '#register',
  registerLabel: 'Register',
}

export const workshops = [
  {
    id: 1,
    title: 'Creative Pilgrimage – Creative Lessons from Cannes Lions 2023',
    description: 'The School of Thought, Andheri',
    fullDescription: 'Our first workshop. A studio of 30 students and professionals across marketing, finance, HR, psychology, design etc., discussing everyday problems through a creativity lens.',
    image: '/images/WS/TST XIC Pic.png',
    featured: false,
  },
  {
    id: 2,
    title: 'Creative Pilgrimage',
    description: 'MICA – The Mecca of Advertising',
    fullDescription: 'Attended by ~50 students, exploring the theme of Cannes Lions 2023 and the Synaptic Theory of Creativity.',
    image: '/images/WS/TST XIC Pic.png',
    featured: false,
  },
  {
    id: 3,
    title: 'Creative Pilgrimage',
    description: 'NMIMS School of Branding & Advertising, Mumbai',
    fullDescription: 'A session for ~60 students of the `25 batch, connecting creative thinking with real-world communication as a part of training and placements prep.',
    image: '/images/WS/TST XIC Pic.png',
    featured: false,
  },
  {
    id: 4,
    title: 'Once Upon a Time & Beyond – The Power of Storytelling',
    description: 'Literaria – Ambala Literature Festival',
    fullDescription: 'Shared a panel with Dolly Singh and Shally Vij, discussing the role of stories in education, business, and life,_tf with the students, and literature enthusiasts of Punjab and Haryana.',
    image: '/images/WS/Literaria.png',
    featured: true,
  },
  {
    id: 5,
    title: 'Creative Pilgrimage – Creative Lessons from Cannes Lions 2023',
    description: 'Xavier Institute of Communications, Mumbai',
    fullDescription: 'A 4-hour workshop for ~40 postgraduate students creating campaigns before seeing award-winning ones, and comparing their instinct with excellence.',
    image: '/images/WS/TST XIC Pic.png',
    featured: true,
  },
  {
    id: 6,
    title: 'The Synaptic Theory of Creativity',
    description: 'Atlas Skilltech University & Colaba Causeway',
    fullDescription: 'A 3-day experience for ~60 BBA (Hons.) Digital Branding & Advertising students, blending theory, fieldwork at Colaba Causeway, and story presentations.',
    image: '/images/WS/Bar.png',
    featured: false,
  },
  {
    id: 7,
    title: 'The Synaptic Theory of Creativity – Insights from Cannes Lions',
    description: 'Atlas Skilltech University & The Story Tribe',
    fullDescription: 'A 3-day experience for ~60 BBA (Hons.) Digital Branding & Advertising students, blending theory, fieldwork at Colaba Causeway, and story presentations.',
    image: '/images/WS/Bar.png',
    featured: true,
  },
  {
    id: 8,
    title: 'Because I\'m Worth It – An Ode to the Line That Changed Advertising',
    description: 'Reclamo, Mithibai College',
    fullDescription: 'An immersive screening and guided storytelling session around \'The Final Copy\' of Ilon Specht, exploring identity, self-worth, and creativity.',
    image: '/images/WS/TST XIC Pic.png',
    featured: false,
  },
  {
    id: 9,
    title: 'The Power of Stories',
    description: 'Mitron Bar & Café, Bandra',
    fullDescription: 'An unconventional yet interactive lecture held in a bar setting, attracting professionals, business owners, and curious minds to discover the power of stories.',
    image: '/images/WS/TST XIC Pic.png',
    featured: false,
  },
  {
    id: 10,
    title: 'Creative Pilgrimage',
    description: 'Andrean Entrepreneurship & Incubation Cell, St. Andrew\'s College, Mumbai',
    fullDescription: 'A placement-oriented workshop for ~60 students, linking creative thinking with real-world communication challenges.',
    image: '/images/WS/TST XIC Pic.png',
    featured: false,
  },
  {
    id: 11,
    title: 'Kahaniya, Creativity aur Coffee',
    description: 'Tim Hortons Café, BKC',
    fullDescription: 'A no-screens evening filled with stories, music, conversations, and live performances, exploring the creativity of iconic ad campaigns.',
    image: '/images/WS/TimHotels.png',
    featured: true,
  },
]
