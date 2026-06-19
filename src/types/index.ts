export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
  faq: { q: string; a: string };
}

export interface Testimonial {
  name: string;
  text: string;
  rating: number;
}
