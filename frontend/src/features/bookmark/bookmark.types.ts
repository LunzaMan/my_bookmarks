export interface Tags {
  name: string;
  _id: string;
}

export interface Bookmark {
  _id: string;
  user: string;
  title: string;
  url: string;
  folder: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  tags: Tags[] | null;
}
