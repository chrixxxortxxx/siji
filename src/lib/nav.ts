import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import type { IconName } from '../components/Icon';

export interface NavItem {
  label: string;
  to: string;
  /** Home-page section (its id) that marks this item as current while you're scrolled to it. */
  section: string;
  /** Page (path prefix) that marks this item as current. */
  page?: string;
  /** Left out of the tablet top bar, which has less room than the sidebar and the mobile menu. */
  sidebarOnly?: boolean;
  /** A page of its own rather than a home section: the sidebar lists it near the top, with this icon. */
  icon?: IconName;
}

/** In the home page's order, so the sidebar's marker moves down the list as you scroll down. Contact stays last. */
export const NAV: NavItem[] = [
  { label: 'Home', to: '/', section: 'home' },
  { label: 'About', to: '/#about', section: 'about' },
  { label: 'Experience', to: '/#experience', section: 'experience' },
  { label: 'Skills', to: '/#skills', section: 'skills', sidebarOnly: true },
  { label: 'Certifications', to: '/certifications', section: 'certifications', page: '/certifications' },
  { label: 'Projects', to: '/projects', section: 'projects', page: '/projects' },
  { label: 'Consulting', to: '/consulting', section: 'consulting', page: '/consulting', icon: 'briefcase' },
  { label: 'Contact', to: '/#contact', section: 'contact' },
];

/**
 * Label of the nav item for what's on screen: the page you're on, or on the
 * home page the section you've scrolled to.
 */
export function useCurrentNav(): string | null {
  const { pathname, hash } = useLocation();
  const [section, setSection] = useState(hash.slice(1) || 'home');

  useEffect(() => {
    if (pathname !== '/') return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // The current section is the last one whose top has passed a line a third of the way down the screen.
      const line = window.innerHeight / 3;
      let current = 'home';
      for (const item of NAV) {
        const el = document.getElementById(item.section);
        if (el && el.getBoundingClientRect().top <= line) current = item.section;
      }
      // At the very bottom the last section counts, even if it's too short to reach the line.
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) current = NAV[NAV.length - 1]!.section;
      setSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname === '/') return NAV.find((item) => item.section === section)?.label ?? null;
  return NAV.find((item) => item.page && pathname.startsWith(item.page))?.label ?? null;
}
