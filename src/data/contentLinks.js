/**
 * Single source of truth for YouTube and Instagram content.
 * Add or remove items here — YouTube and Instagram pages render from these arrays.
 *
 * YouTube featured video: set featured: true on the video you want in the hero.
 * If none have featured: true, the first video in the array is used.
 */

export const youtubeVideos = [
  {
    id: 1,
    url: 'https://youtube.com/shorts/5gRFQFIX9rM?si=58KUf2ff7RYKYAD4',
  },
  {
    id: 2,
    url: 'https://youtube.com/shorts/Qc-1Iw71TME?si=Zw6h6UdJ6O9YrfeF',
  },
  {
    id: 3,
    url: 'https://youtube.com/shorts/kEkI-1moCLY?si=QMWxQOnV7b8rTmai',
  },
  {
    id: 4,
    url: 'https://youtube.com/shorts/V2XdI_JOEYU?si=IS7eJnQxOK3OJxGj',
    featured: true, // <-- change to true on the video you want as featured 
  },
  {
    id: 5,
    url: 'https://youtube.com/shorts/F_STWzrPsd0?si=jXTpY6zJ3U2CpUsL',
  },{
    id: 6,
      url: 'https://youtube.com/shorts/VjYRvvrXVQQ?si=QXaSJum7OVBt2ptX',
    },
  {
  id: 7,
    url: 'https://youtube.com/shorts/CA7gjKmo9Xk?si=f1yZqyKTbutk-Zym',
  },{
  id: 8,
    url: 'https://youtube.com/shorts/kKfzKFDGwbE?si=e1OpsB-bSol8s7hy',
  },

]

export const instagramReels = [
  { id: 1, url: 'https://www.instagram.com/reel/DUGChEzDOeW/' },
  { id: 2, url: 'https://www.instagram.com/reel/DT76RL4DDmo/' },
  { id: 3, url: 'https://www.instagram.com/reel/DTfcY_5kgq1/' },
  { id: 4, url: 'https://www.instagram.com/reel/DTXEMA6DMw_/' },
  { id: 5, url: 'https://www.instagram.com/reel/DTNvcq3DPha/' },
  { id: 6, url: 'https://www.instagram.com/reel/DTEr1MRDJxN/' },
  { id: 7, url: 'https://www.instagram.com/reel/DSL5BuZjJaj/' },
  { id: 8, url: 'https://www.instagram.com/reel/DQzUh1zDMlT/' },
  { id: 9, url: 'https://www.instagram.com/reel/DQv1MlsDA3W/' },
]
