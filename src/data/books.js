/**
 * Books data — single source for Books page.
 * Add a book: add object here + cover image in public/images/
 * No JSX changes needed.
 *
 * firstPageContent: use **text** for bold section headers in the open view.
 */

export const books = [
  {
    id: 'do-epic-shit',
    title: 'Do Epic Shit',
    author: 'Ankur Warikoo',
    coverImage: '/images/bookcover.jpg',
    featured: true,
    color: '#F9E71C',
    buyLink: 'https://www.amazon.in/dp/9391165486/ref=cm_sw_r_as_gl_api_glt_fabc_NK3C7XXD87BM58E94XW5?linkCode=ml1&tag=ankurwarikoo-21',
    firstPageContent: `The book is not a traditional narrative; instead, it is a collection of "brutally honest" thoughts, personal anecdotes, and actionable advice designed to be read in any order. It is divided into six main sections:

**Success (and Failure):** Redefining failure as a necessary asset and learning to take responsibility for one's work.

**Habits:** Focusing on consistent small actions rather than just setting lofty goals.

**Awareness:** Emphasising self-awareness as the starting point for effective decision-making.

**Entrepreneurship:** Treating entrepreneurship as a mindset of innovation and ownership regardless of job title.

**Money:** Practical foundations for money management, investing, and avoiding common financial mistakes.

**Relationships:** Exploring the roles of empathy, respect, and authenticity in building strong connections.`,
  },
]
