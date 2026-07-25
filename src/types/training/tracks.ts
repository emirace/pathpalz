export interface ITrack {
  id: number;
  title: string;
  slug: string;
  description: string;
  duration_weeks: number;
  price: string;
  status: string;
  created_at: string;
  updated_at: string;
  published_instructors: {
    id: number;
    user_id: number;
    description: string;
    teachable_type: string;
    teachable_id: number;
    created_at: string;
    updated_at: string;
    is_published: number;
    social_media_link: string;
    profile_image: string;
    user: {
      id: number;
      external_id: string;
      email: string;
      first_name?: string;
      last_name?: string;
      usertype: string[];
      created_at: string;
      updated_at: string;
    };
  }[];
}
