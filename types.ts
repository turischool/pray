
export interface Testimonial {
  id: number;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface CourseModule {
  id: number;
  title: string;
  icon: string;
  lessons: string[];
}

export interface DemoSite {
  id: number;
  title: string;
  icon: string;
  url: string;
  credentials: {
    email?: string;
    password?: string;
    tracking?: string;
  };
}
