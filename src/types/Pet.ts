export type Species = 'dog' | 'cat' | 'fish' | 'bird' | 'rodent';

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: string;
  image: string;
  description: string;
}
