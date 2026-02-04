export type Screen = 'welcome' | 'home' | 'detail' | 'application' | 'profile';

export interface Pet {
  id: string;
  name: string;
  breed: string;
  gender: 'male' | 'female';
  age: string;
  distance: string;
  price?: string;
  weight?: string;
  image: string;
  tags?: string[];
  location?: string;
  description?: string;
  owner?: {
    name: string;
    shelter: string;
    image: string;
  };
  gallery?: string[];
}
