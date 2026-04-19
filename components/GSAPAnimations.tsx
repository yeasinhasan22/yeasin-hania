'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function GSAPAnimations() {
  useEffect(() => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Fade in animations for sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none',
          },
        }
      );
    });

    // Stagger animations for cards
    const cards = document.querySelectorAll('[class*="rounded-"]');
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 30,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none',
          },
        }
      );
    });

    // Floating animation for decorative elements
    const floatElements = document.querySelectorAll('[class*="opacity-20"]');
    floatElements.forEach((el, index) => {
      gsap.to(el, {
        y: '-=20',
        rotation: 360,
        duration: 3 + index * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    // Text reveal animations
    const headings = document.querySelectorAll('h1, h2, h3');
    headings.forEach((heading) => {
      gsap.fromTo(
        heading,
        {
          opacity: 0,
          y: 20,
          skewY: 5,
        },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
            toggleActions: 'play none',
          },
        }
      );
    });

    // Button pulse effect
    const buttons = document.querySelectorAll('button');
    buttons.forEach((button) => {
      gsap.to(button, {
        boxShadow: '0 0 0 10px rgba(139, 154, 125, 0.3)',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      gsap.killTweensOf(headings);
      gsap.killTweensOf(cards);
      gsap.killTweensOf(buttons);
    };
  }, []);

  return null;
}