import { IconType } from "react-icons";
export interface Project {
  id: string;
  look: string; // e.g. "Look 01"
  title: string;
  season: string; // e.g. "SS25"
  category: string;
  description: string;
  materials: string;
  images: { src: string; alt: string }[];

}

export interface EducationEntry {
  id: string;
  period: string;
  title: string;
  place: string;
  detail: string;
}

export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  place: string;
  detail: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  portrait: { src: string; alt: string };
  cvHref: string;
  location: string;
  email: string;
  instagram: string;
   tag_box:{
    "Icon" : string,
    "url" : string,
    "name" : string
  }[]
}
