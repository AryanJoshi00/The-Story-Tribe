const SITE = 'The Story Tribe'

const pages = {
  '/': [
    `${SITE} | Storytelling workshops, books and videos`,
    'Celebrate and explore the power of storytelling across disciplines and genres, with workshops, books and videos from The Story Tribe.',
  ],
  '/workshops': [`Workshops | ${SITE}`, 'Upcoming and past storytelling and creativity workshops by The Story Tribe.'],
  '/courses': [`Courses: coming soon | ${SITE}`, 'Courses from The Story Tribe are coming soon.'],
  '/public-speaking': [`Public speaking: coming soon | ${SITE}`, 'Public speaking from The Story Tribe is coming soon.'],
  '/youtube': [`YouTube | ${SITE}`, 'Shorts, videos and stories from The Story Tribe on YouTube.'],
  '/instagram': [`Instagram | ${SITE}`, 'Reels, facts, ideas and stories from The Story Tribe on Instagram.'],
  '/books': [`Books | ${SITE}`, '30 Second Thrillers by K. V. Sridhar: the stories behind well-loved Indian ads.'],
  '/about': [`About | ${SITE}`, 'Meet Yogesh Kamath and read how The Story Tribe began.'],
  '/contact': [`Contact | ${SITE}`, 'Get in touch with The Story Tribe to collaborate or create something together.'],
}

const notFound = [`Page not found | ${SITE}`, 'This page does not exist.']

export function getPageMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const [title, description] = pages[path] || notFound
  return { title, description, path, found: Boolean(pages[path]) }
}
