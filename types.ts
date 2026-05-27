export type Plan = 'free_trial' | 'premium';
export type Status = 'pending' | 'active' | 'suspended';

export interface Profile {
  id: string;
  email: string;
  plan: Plan;
  status: Status;
  trial_ends_at: string;
  created_at: string;
}

export interface Photo {
  id: string;
  user_id: string;
  image_url: string;
  file_name: string;
  created_at: string;
}

export interface Album {
  id: string;
  user_id: string;
  title: string;
  created_at: string;
}
