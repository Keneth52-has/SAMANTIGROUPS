export interface MenuItem {
    label: string
    path: string
    children?: { label: string; path: string }[]
  }
  
  export const menu: MenuItem[] = [
    { label: 'Home', path: '/' },
    {
      label: 'Governance',
      path: '/governance',
      children: [
        { label: 'Chairman', path: '/governance/chairman' },
        { label: 'Board Members', path: '/governance/board-members' },
        { label: 'Policies', path: '/governance/policies' },
        { label: 'Administration', path: '/governance/administration' },
      ],
    },
    {
      label: 'Services',
      path: '/services',
      children: [
        { label: 'Education Support', path: '/services/education-support' },
        { label: 'Health Program', path: '/services/health-program' },
        { label: 'Women Empowerment', path: '/services/women-empowerment' },
        { label: 'Loan and Trainings', path: '/services/loan-and-trainings' },
      ],
    },
    {
      label: 'Careers',
      path: '/careers',
      children: [
        { label: 'Job Openings', path: '/careers/job-openings' },
        { label: 'Internship', path: '/careers/internship' },
        { label: 'Apply', path: '/careers/apply' },
      ],
    },
    {
      label: 'News and Events',
      path: '/news-events',
      children: [
        { label: 'Latest News', path: '/news-events/latest-news' },
        { label: 'Programs', path: '/news-events/programs' },
        { label: 'Gallery', path: '/news-events/gallery' },
      ],
    },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ]