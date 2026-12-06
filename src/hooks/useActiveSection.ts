import { useEffect, useState } from 'react';

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState('profile');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.resume-sections > section[id]'));
    const header = document.querySelector('.resume-header');
    let frame = 0;

    function update() {
      const threshold = (header?.getBoundingClientRect().bottom ?? 0) + 32;
      const lastSection = sections.at(-1);
      if (lastSection && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        setActiveSection(lastSection.id);
        return;
      }

      let active = sections[0]?.id ?? 'profile';
      for (const section of sections) {
        if (section.getBoundingClientRect().top > threshold) break;
        active = section.id;
      }
      setActiveSection(active);
    }

    function scheduleUpdate() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return activeSection;
}
