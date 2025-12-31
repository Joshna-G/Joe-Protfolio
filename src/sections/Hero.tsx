import { Container, Typography, Box } from '@mui/material';
import SectionWrapper from '../components/ui/Section';
import AnimatedText from '../components/ui/AnimatedText';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -150]); // Parallax for text

  return (
    <SectionWrapper id="home" fullWidth>
      <Container maxWidth={false} sx={{ height: '100vh', display: 'flex', alignItems: 'center', position: 'relative', px: { xs: 1, md: 2 } }}>
        
        {/* Left Side Content: Label + SOFTWARE */}
        <Box 
            component={motion.div} 
            style={{ y: y1 }}
            sx={{ 
                position: 'relative', 
                zIndex: 1, 
                width: '43%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-end', 
                textAlign: 'right',
                overflow: 'visible'
            }}
        >
            <Typography variant="h6" sx={{ letterSpacing: '0.2em', mb: 2, mr: 8, color: '#ccf381', fontSize: { xs: '0.8rem', md: '1.25rem' } }}>
                JOSHNA
            </Typography>
            <AnimatedText 
                text="SOFTWARE" 
                variant="h1" 
                sx={{ fontSize: { xs: '11.5vw', md: '7.5vw' }, fontWeight: 900, lineHeight: 0.8, color: 'text.primary', whiteSpace: 'nowrap' }} 
            />
        </Box>

        {/* Center Spacer for Fixed Avatar */}
        <Box sx={{ width: '16%' }} />

        {/* Right Side Content: DEVELOPER + Bio */}
        <Box 
            component={motion.div} 
            style={{ y: y1 }}
            sx={{ 
                position: 'relative', 
                zIndex: 1, 
                width: '42%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
                textAlign: 'left',
                overflow: 'visible'
            }}
        >
             <AnimatedText 
                text="DEVELOPER" 
                variant="h1" 
                sx={{ fontSize: { xs: '11.5vw', md: '7.5vw' }, fontWeight: 900, lineHeight: 0.8, color: 'text.disabled', whiteSpace: 'nowrap' }} 
            />
            
            <Box sx={{ mt: 4, maxWidth: '400px', alignSelf: 'flex-end', textAlign: 'left' }}> {/* Bio aligns Right */}
                <Typography variant="body1" sx={{ fontSize: '1.2rem', color: 'text.secondary', lineHeight: 1.6 }}>
                    I'm a Full Stack Developer transforming complex problems into elegant, user-centric digital solutions.
                </Typography>
            </Box>
        </Box>

      </Container>
    </SectionWrapper>
  );
};

export default Hero;
