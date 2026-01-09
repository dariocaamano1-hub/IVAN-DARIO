
export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  category: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  duration: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  location: string;
  uploader: string;
}

export interface TopTenItem {
  rank: number;
  title: string;
  category: string;
  trend: 'up' | 'down' | 'stable';
}
