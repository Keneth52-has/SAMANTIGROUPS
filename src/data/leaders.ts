export interface Leader {
    name: string
    role: string
    image: string
    path: string
    quote: string
  }
  
  export const leaders: Leader[] = [
    {
      name: 'Shri Kalmesh S Mudekkanavar',
      role: 'Founder-Chairman',
      image: '/images/founder-chairman.jpg',
      path: '/governance/chairman',
      quote:
        'Our mission is to generate employment, build entrepreneurs and create a self-reliant, empowered society.',
    },
    {
      name: 'Smt. Kavita K Mudekkanavar',
      role: 'Managing Director & Founder Director',
      image: '/images/managing-director.jpg',
      path: '/governance/board-members',
      quote:
        'We turn community support into lasting opportunity for women, youth and self-help groups.',
    },
  ]