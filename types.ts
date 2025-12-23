import React from 'react';

export interface Program {
  id: string;
  title: string;
  subtitle: string;
  features: string[];
  icon: React.ReactNode;
  image: string;
  // Detailed view fields
  description: string;
  schedule: string;
  duration: string;
  curriculum: string[];
  priceLabel?: string;
}

export interface Level {
  code: string;
  title: string;
  description: string;
  arabicLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Principle {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
}