export interface Project {
  id: string;
  name: string;
  mark: string;
  node: 'ico' | 'box' | 'dod' | 'tet' | 'cyl' | 'oct';
  side: 'l' | 'r';
  category: string;
  tech: string[];
  link: string;
  github: string;
  /** файл у public/img, напр. 'weather.jpg' */
  image?: string;
}

export const projects: Project[] = [
    { id: 'p1', name: 'MailCraft AI', mark: 'MC', node: 'ico', side: 'r', category: 'Next.js',
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Claude AI'],
      link: 'https://test-tasks-1.vercel.app/', github: 'https://github.com/Alina-eng-art/Test-tasks-1' },
    { id: 'p2', name: 'UI Experience', mark: 'UI', node: 'box', side: 'l', category: 'JavaScript',
      tech: ['JavaScript', 'GSAP', 'CSS'],
      link: 'https://alina-eng-art.github.io/UI-Experience/', github: 'https://github.com/Alina-eng-art/UI-Experience' },
    { id: 'p3', name: 'Weather App', mark: 'WA', node: 'dod', side: 'r', category: 'React',
      tech: ['React', 'API', 'Leaflet', 'Tailwind'],
      link: 'https://alina-eng-art.github.io/Weather-app/', github: 'https://github.com/Alina-eng-art/Weather-app' },
    { id: 'p4', name: 'Time Tracker', mark: 'TT', node: 'tet', side: 'l', category: 'Full-stack',
      tech: ['NestJS', 'TypeScript', 'React', 'REST API', 'PostgreSQL'],
      link: 'https://time-tracker-fullstack-ktik.onrender.com', github: 'https://github.com/Alina-eng-art/time-tracker-fullstack' },
    { id: 'p5', name: 'Movie App', mark: 'MA', node: 'cyl', side: 'r', category: 'Vue',
      tech: ['Vue', 'Vite', 'API', 'CSS'],
      link: 'https://alina-eng-art.github.io/movie-app/', github: 'https://github.com/Alina-eng-art/movie-app' },
    { id: 'p6', name: 'MediaBuy Landing', mark: 'MB', node: 'oct', side: 'l', category: 'Landing',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://alina-eng-art.github.io/Test-tasks/', github: 'https://github.com/Alina-eng-art/Test-tasks' }
    /* Щоб показати справжній скріншот, додайте поле image: 'assets/img/назва.jpg' */
  ];
