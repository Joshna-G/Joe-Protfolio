import { Container, Grid, Typography, Box } from '@mui/material';
import SectionWrapper from '../components/ui/Section';


const About = () => {
  return (
    <SectionWrapper id="about">
      <Container maxWidth="xl">
        <Grid container spacing={8} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            {/* Reserved Space for ScrollAvatar */}
            <Box sx={{ height: '600px', width: '100%' }} /> 
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h2" sx={{ mb: 3, fontWeight: 700, color: 'white' }}>
                About Me
             </Typography>
             
             <Typography variant="body1" sx={{ fontSize: '1.1rem', color: 'text.secondary', lineHeight: 1.8, mb: 4 }}>
                I'm Joshna, a Software Developer focused on building scalable, user-centric web applications. I work across frontend and backend development, You’ll find me building side projects, diving into new tech stacks, or simply exploring what’s next in the world of web development. I transform ideas into high-performance digital products. My goal is to create applications that are intuitive, efficient, ensuring a seamless experience for users.
             </Typography>

             {/* Skills Tags */}
             <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 6 }}>
                {['React.js', 'Next.js','TypeScript', 'Node.js', 'Prisma', 'MySQL','REST APIs', 'Performance Optimization','Clean Architecture'].map((skill) => (
                    <Box 
                        key={skill}
                        sx={{ 
                            px: 2.5, 
                            py: 1, 
                            bgcolor: 'rgba(255,255,255,0.08)', // Lighter background
                            borderRadius: '12px',
                            color: '#fff', // White text
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            letterSpacing: '0.03em',
                            border: '1px solid rgba(255,255,255,0.15)',
                            transition: 'all 0.3s ease',
                            cursor: 'default',
                            '&:hover': {
                                borderColor: '#ccf381',
                                color: '#ccf381',
                                bgcolor: 'rgba(204, 243, 129, 0.05)',
                                transform: 'translateY(-2px)'
                            }
                        }}
                    >
                        {skill}
                    </Box>
                ))}
             </Box>

             {/* Stats Row */}
             <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                 {[
                     { number: '15+', label: 'UI Designs' },
                     { number: '500+', label: 'Hours of Coding' },
                     { number: '99+', label: 'Cups of Coffee' }
                 ].map((stat) => (
                     <Box 
                        key={stat.label}
                        sx={{ 
                            flex: 1,
                            minWidth: '140px',
                            p: 3,
                            bgcolor: '#1a1a1a', // Darker card bg
                            borderRadius: '16px',
                            textAlign: 'center',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}
                     >
                         <Typography variant="h3" sx={{ color: '#ccf381', fontWeight: 800, mb: 0.5 }}>
                             {stat.number}
                         </Typography>
                         <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                             {stat.label}
                         </Typography>
                     </Box>
                 ))}
             </Box>
          </Grid>
        </Grid>
      </Container>
    </SectionWrapper>
  );
};

export default About;
