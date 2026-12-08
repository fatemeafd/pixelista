export type Member = {
  slug: string;
  available: boolean;
  name: string;
  role: string;
  skills: string[];
  image: string;
  bio: string;
  github: string;
  linkedin: string;
  resume: string;
  education: string[];
  email: string;
  projects: MemberProject[];
  posts: MemberPost[];
};

export type MemberProject = {
  id: string;
  title: string;
  summary: string;
  image?: string;
};

export type MemberPost = {
  slug: string;
  title: string;
  date: string;
};
