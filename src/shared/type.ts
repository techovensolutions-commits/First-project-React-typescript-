import { ReactNode } from "react";

/* ================================
   Navigation Page Names
================================ */
export enum SelectedPage {
  Home = "home",
  Benefits = "benefits",
  OurClasses = "ourclasses",
  ContactUs = "contactus",
}

/* ================================
   Benefits Section Type
================================ */
export interface BenefitType {
  icon: ReactNode;
  title: string;
  description: string;
}

/* ================================
   Our Classes Section Type
================================ */
export interface ClassType {
  name: string;
  description?: string;
  image: string;
}
