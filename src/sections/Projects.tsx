import { useRef, useLayoutEffect, useState } from 'react';
import { Box, Typography, Card } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: 'E-Commerce Platform', category: 'Web App', color: '#1a1a1a', image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80' },
  { id: 2, title: 'Finance Dashboard', category: 'SaaS', color: '#222222', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80' },
  { id: 3, title: 'Luxury Brand Portfolio', category: 'Creative', color: '#1a1a1a', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80' },
  { id: 4, title: 'Social Media App', category: 'Mobile', color: '#222222', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80' },
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      
      if (!track || !section) return;

      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <Box 
        ref={sectionRef} 
        id="projects"
        component="section" 
        onMouseMove={handleMouseMove}
        data-hide-cursor="true" // Hides global custom cursor
        sx={{ 
            height: '100vh', 
            overflow: 'hidden', 
            bgcolor: 'background.default',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            cursor: 'none' 
        }}
    >
        <Box sx={{ px: { xs: 4, md: 8 }, mb: 4 }}>
             <Typography variant="h6" color="secondary">Selected Work</Typography>
        </Box>

        <Box 
            ref={trackRef} 
            sx={{ 
                display: 'flex', 
                gap: '4vw', 
                px: { xs: 4, md: 8 }, 
                width: 'max-content' 
            }}
        >
            {projects.map((project) => (
                <Card 
                    key={project.id}
                    onMouseEnter={() => setActiveProject(project.id)}
                    onMouseLeave={() => setActiveProject(null)}
                    sx={{
                        width: { xs: '85vw', md: '45vw' },
                        height: '60vh',
                        bgcolor: project.color,
                        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.9) 100%), url(${project.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        transition: 'transform 0.3s ease',
                        '&:hover': {
                            transform: 'scale(0.98)',
                        }
                    }}
                >
                    <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <Box>
                            <Typography variant="overline" color="secondary" sx={{ letterSpacing: '0.1em' }}>{project.category}</Typography>
                            <Typography variant="h3" sx={{ mt: 1, fontWeight: 700 }}>{project.title}</Typography>
                        </Box>
                    </Box>
                </Card>
            ))}
        </Box>

        {/* Magnetic Floating Button Cursor */}
        <Box
            component="div"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '80px',
                height: '80px',
                pointerEvents: 'none',
                zIndex: 9999,
                transform: `translate(${cursorPos.x - 40}px, ${cursorPos.y - 40}px)`, // Centered
                transition: 'transform 0.1s linear, opacity 0.2s ease', 
                opacity: activeProject ? 1 : 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
             <Box sx={{ 
                width: '100%', 
                height: '100%', 
                borderRadius: '50%', 
                bgcolor: '#ccf381', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'black'
            }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
            </Box>
        </Box>
    </Box>
  );
};

export default Projects;
