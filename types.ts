
export enum Category {
  ALL = 'All',
  BRANDING = 'Branding',
  WEB = 'Web Design',
  MOTION = 'Motion',
  EXPERIMENTAL = 'Experimental'
}

export interface Project {
  id: number;
  title: string;
  category: Category;
  description: string;
  imageUrl: string;
  year: string;
  client: string;
  youtubeUrl: string; // Nuevo campo para el enlace de video
}
