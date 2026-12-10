import {
  Lightbulb, Layers, Target, BookOpen, Users, GraduationCap, FileText, ClipboardCheck,
  ShoppingCart, CreditCard, TrendingUp, LayoutDashboard, Building2, Code2, Globe,
  Cloud, School, Workflow, Plug, Boxes, Sparkles, Network, HeartHandshake,
  type LucideIcon,
} from 'lucide-react';
import { siteConfig } from './siteConfig';

export interface IconItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const principles: IconItem[] = [
  { icon: Lightbulb, title: 'Innovation', description: 'Building useful solutions through modern technologies and creative thinking.' },
  { icon: Layers, title: 'Scalability', description: 'Developing flexible software designed to grow with changing needs.' },
  { icon: Target, title: 'Purpose', description: 'Creating technology that delivers practical value to institutions and businesses.' },
];

export const campusFeatures: IconItem[] = [
  { icon: BookOpen, title: 'Course Management', description: 'Create, organise and publish courses from one place.' },
  { icon: Users, title: 'Student Management', description: 'Manage student records, enrolments and access.' },
  { icon: GraduationCap, title: 'Teacher Management', description: 'Assign teachers to courses and manage their access.' },
  { icon: FileText, title: 'Learning Materials', description: 'Share documents, lessons and resources with learners.' },
  { icon: ClipboardCheck, title: 'Assessments & Evaluations', description: 'Run assessments and review learner performance.' },
  { icon: ShoppingCart, title: 'Online Course Purchasing', description: 'Let learners browse and purchase courses online.' },
  { icon: CreditCard, title: 'Payment Integration', description: 'Accept course payments through an integrated gateway.' },
  { icon: TrendingUp, title: 'Learning Progress Tracking', description: 'Follow each learner’s progress through their courses.' },
  { icon: LayoutDashboard, title: 'Administrative Dashboard', description: 'A clear overview for administrators and staff.' },
  { icon: Building2, title: 'Multi-Institution Architecture', description: 'Serve multiple institutions from a single platform.' },
];

export const solutions: IconItem[] = [
  { icon: Code2, title: 'Custom Software Development', description: 'Software designed around your specific workflows, requirements and goals.' },
  { icon: Globe, title: 'Web Application Development', description: 'Fast, responsive and secure web applications built with modern frameworks.' },
  { icon: Cloud, title: 'SaaS Product Development', description: 'Planning, building and evolving cloud-based software products.' },
  { icon: School, title: 'Educational Technology Solutions', description: 'Digital platforms that support learning and institutional management.' },
  { icon: Workflow, title: 'Business Automation Solutions', description: 'Replacing repetitive manual work with reliable automated processes.' },
  { icon: Plug, title: 'Digital Solutions & Integration', description: 'Connecting systems, services and data so they work together smoothly.' },
];

export const whyZionNex: IconItem[] = [
  { icon: Boxes, title: 'Product-First Thinking', description: 'We think like product builders — focusing on long-term value, usability and real outcomes.' },
  { icon: Sparkles, title: 'Practical Innovation', description: 'Modern technology applied where it genuinely solves a problem, not for its own sake.' },
  { icon: Network, title: 'Scalable Architecture', description: 'Solid foundations that let software grow with users, data and new requirements.' },
  { icon: HeartHandshake, title: 'User-Centered Experiences', description: 'Clean, intuitive interfaces designed around the people who use them every day.' },
];

export interface TeamMember {
  name: string;
  role: string;
  phone: { label: string; tel: string };
  image: string;
  bio: string;
}

export const team: TeamMember[] = [
  {
    name: 'Dr. SunderRaj',
    role: 'IT Director',
    phone: siteConfig.contacts.itDirector,
    image: siteConfig.images.sunderraj,
    bio: 'Providing technology leadership, strategic direction and guidance towards the development and growth of ZionNex IT Solutions and its digital product ecosystem.',
  },
  {
    name: 'Daniel J Sadananda',
    role: 'Product Developer',
    phone: siteConfig.contacts.primary,
    image: siteConfig.images.daniel,
    bio: 'Focused on software engineering, product development and building practical technology solutions. Passionate about creating scalable applications that solve real-world problems and deliver meaningful digital experiences.',
  },
];
