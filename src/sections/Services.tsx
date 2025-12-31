import { useState, useRef } from 'react';
import { Box, Typography, Collapse, IconButton, Grid } from '@mui/material';
import SectionWrapper from '../components/ui/Section';
import { motion, AnimatePresence } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

// Mock Data
const services = [
  {
    id: '01',
    title: 'Frontend Engineering',
    description: 'Building responsive, accessible, and high-performance user interfaces using React, Next.js, Vue.js, and modern CSS practices with strong UI/UX fundamentals.',
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=600&q=80', // Coding / React
  },
  {
    id: '02',
    title: 'Full-Stack Web Development',
    description: 'Developing scalable and secure web applications using Node.js, PHP, Prisma, MySQL, and Firebase with clean architecture and production-ready standards.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
  },
  {
    id: '03',
    title: 'API & Backend Development',
    description: 'Designing and implementing RESTful APIs, authentication flows, and backend logic with performance optimization and maintainability in mind.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&q=80',
  },
  {
    id: '04',
    title: 'Product-Focused Development',
    description: 'Working closely with product requirements to deliver reliable features, improve user experience, and maintain code quality in real-world production systems.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80', // Team / Product Planning
  },
];

const Services = () => {
  const [activeAccordion, setActiveAccordion] = useState<string | null>('01');
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <SectionWrapper id="services" className="services-section">
      <Box 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        sx={{ position: 'relative', width: '100%', cursor: 'default' }}
      >
        <Typography variant="h6" color="secondary" sx={{ mb: 6 }}>
           What I Do
        </Typography>

        <Grid container spacing={4}>
            {/* Services List - Left Side */}
            <Grid size={{ xs: 12, md: 7 }}>
                <Box>
                    {services.map((service) => (
                        <Box 
                            key={service.id}
                            onMouseEnter={() => setHoveredService(service.id)}
                            onMouseLeave={() => setHoveredService(null)}
                            onClick={() => setActiveAccordion(activeAccordion === service.id ? null : service.id)}
                            sx={{ 
                                borderTop: '1px solid rgba(255,255,255,0.1)',
                                '&:last-child': { borderBottom: '1px solid rgba(255,255,255,0.1)' },
                                py: 4,
                                cursor: 'pointer',
                                transition: 'background 0.3s',
                                '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' }
                            }}
                            className="hover-trigger"
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                                        {service.id}
                                    </Typography>
                                    <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '3.5rem' }, fontWeight: 500 }}>
                                        {service.title}
                                    </Typography>
                                </Box>
                                <IconButton sx={{ color: 'white' }}>
                                    {activeAccordion === service.id ? <RemoveIcon /> : <AddIcon />}
                                </IconButton>
                            </Box>

                            <Collapse in={activeAccordion === service.id}>
                                <Box sx={{ mt: 2, ml: { md: 10 }, maxWidth: '600px' }}>
                                    <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.25rem' }}>
                                        {service.description}
                                    </Typography>
                                </Box>
                            </Collapse>
                        </Box>
                    ))}
                </Box>
            </Grid>

             {/* Right Side - Reserved for ScrollAvatar */}
            <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: 'none', md: 'block' } }}>
                {/* Empty Space */}
            </Grid>
        </Grid>

        {/* Floating Preview Image */}
        <AnimatePresence>
            {hoveredService && (
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                        opacity: 1, 
                        scale: 1,
                        x: cursorPos.x + 20,
                        y: cursorPos.y - 100
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: 300,
                        height: 200,
                        borderRadius: 2,
                        overflow: 'hidden',
                        zIndex: 10,
                        pointerEvents: 'none',
                        display: { xs: 'none', md: 'block' } // Hide on mobile
                    }}
                >
                    <img 
                        src={services.find(s => s.id === hoveredService)?.image} 
                        alt="Preview" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </Box>
            )}
        </AnimatePresence>

      </Box>
    </SectionWrapper>
  );
};

export default Services;
