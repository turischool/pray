
import React from 'react';
import { Layout, Zap, Users, Globe, Database, ShieldCheck, CreditCard, Ship } from 'lucide-react';
import { CourseModule, DemoSite, Testimonial } from './types';

export const PAYMENT_URL = "https://www.turischool.com/payment";
export const WHATSAPP_URL = "https://wa.link/2gsrtb";

export const PRICING = {
  NGN: "₦20,000",
  GHS: "300 GHS",
  USD: "$20 (Bitcoin / USDT)"
};

export const MODULES: CourseModule[] = [
  {
    id: 1,
    title: "PHP SCRIPT WEBSITE MASTERY",
    icon: "Layout",
    lessons: [
      "Installing PHP scripts",
      "Customizing for clients",
      "Hosting & deployment",
      "Selling websites to businesses"
    ]
  },
  {
    id: 2,
    title: "AI WEBSITE BUILDING",
    icon: "Zap",
    lessons: [
      "Build AI-powered websites",
      "Prompt-based creation",
      "Selling AI websites as a service",
      "Dynamic content generation"
    ]
  },
  {
    id: 3,
    title: "DROP SERVICING BUSINESS",
    icon: "Users",
    lessons: [
      "What drop servicing really is",
      "Finding clients efficiently",
      "Outsourcing cheaply",
      "Keeping profit stress-free"
    ]
  }
];

export const DEMO_SITES: DemoSite[] = [
  {
    id: 1,
    title: "Online Banking",
    icon: "ShieldCheck",
    url: "https://www.turischool.com",
    credentials: {
      email: "voplh3b95z@ibolinva.com",
      password: "user01236"
    }
  },
  {
    id: 2,
    title: "Investment Platform",
    icon: "CreditCard",
    url: "https://www.turischool.com",
    credentials: {
      email: "user@mail.com",
      password: "123456"
    }
  },
  {
    id: 3,
    title: "Shipping & Courier Tracking",
    icon: "Ship",
    url: "https://www.turischool.com",
    credentials: {
      tracking: "1234567890"
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Chinedu A.",
    location: "Lagos",
    avatar: "https://picsum.photos/seed/chi/100/100",
    rating: 5,
    text: "This training changed my life. I sold my first investment script for 150k within 2 weeks of starting!"
  },
  {
    id: 2,
    name: "Aisha M.",
    location: "Abuja",
    avatar: "https://picsum.photos/seed/aisha/100/100",
    rating: 5,
    text: "The AI module is pure magic. I now build professional websites in minutes using prompts."
  },
  {
    id: 3,
    name: "Oluwaseun T.",
    location: "Ibadan",
    avatar: "https://picsum.photos/seed/seun/100/100",
    rating: 5,
    text: "Drop servicing is the real deal. I don't even code, I just find clients and manage the profit."
  }
];
