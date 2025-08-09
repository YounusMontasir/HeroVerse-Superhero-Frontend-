export interface ISuperhero {
  id?: string;
  name?: string;
  created?: string;
  updated?: string;
  collectionId?: string;
  collectionName?: string;
  image?: {
    url?: string;
  };
  appearance?: {
    gender?: string;
    race?: string;
    height?: string[];
    weight?: string[];
    "eye-color"?: string;
    "hair-color"?: string;
  };
  biography?: {
    "full-name"?: string;
    "alter-egos"?: string;
    aliases?: string[];
    "place-of-birth"?: string;
    "first-appearance"?: string;
    publisher?: string;
    alignment?: string;
  };
  powerstats?: {
    intelligence?: string;
    strength?: string;
    speed?: string;
    durability?: string;
    power?: string;
    combat?: string;
  };
  connections?: {
    "group-affiliation"?: string;
    relatives?: string;
  };
  work?: {
    occupation?: string;
    base?: string;
  };
}
