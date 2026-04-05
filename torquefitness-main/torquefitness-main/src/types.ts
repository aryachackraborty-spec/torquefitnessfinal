export type Branch = 'Baghajatin' | 'Jadavpur';

export interface BranchInfo {
  name: string;
  address: string;
  phone: string;
  secondaryPhone?: string;
  mapUrl: string;
  instagram: string;
}

export interface Trainer {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
}
