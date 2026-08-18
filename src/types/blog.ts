export interface BlogPost {
  id: string;
  body?: string;
  data: {
    title: string;
    pubDate: string;
    description: string;
    author: string;
    draft: boolean;
    tags: string[];
  };
}
