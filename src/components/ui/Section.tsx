import React, { useRef, useLayoutEffect } from 'react';
import { Box, Container } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  fullWidth?: boolean;
}

const SectionWrapper = ({ children, id, className, fullWidth = false }: SectionWrapperProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        // Default fade-in for all sections
       gsap.fromTo(sectionRef.current, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%', // Start animation when top of section hits 80% screen height
            toggleActions: 'play none none reverse',
          }
        }
       );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Box
      component="section"
      ref={sectionRef}
      id={id}
      className={className}
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'background.default',
      }}
    >
        {fullWidth ? (
            children
        ) : (
            <Container maxWidth="xl">
                {children}
            </Container>
        )}
    </Box>
  );
};

export default SectionWrapper;
