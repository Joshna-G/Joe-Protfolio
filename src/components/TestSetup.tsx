import { useRef, useLayoutEffect } from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TestSetup = () => {
  const boxRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(boxRef.current, {
        scrollTrigger: {
          trigger: boxRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: 100,
        opacity: 0,
        duration: 1,
      });
    }, boxRef);
    return () => ctx.revert();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <div className="row">
        <div className="col-12 text-center mb-5">
          <Typography variant="h2" component="h1" gutterBottom sx={{color: 'primary.main'}}>
            Portfolio Stack Verified
          </Typography>
          <Typography variant="body1" color="text.secondary">
            React + TS + MUI + Framer + GSAP + Bootstrap
          </Typography>
        </div>

        {/* Framer Motion Test */}
        <div className="col-md-6 mb-4">
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            sx={{
              p: 4,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              background: 'background.paper',
            }}
          >
            <Typography variant="h5" gutterBottom>
              Framer Motion
            </Typography>
            <Button variant="contained" color="primary">
              MUI Button
            </Button>
          </Box>
        </div>

        {/* GSAP ScrollTest (Pushed down to test scroll) */}
        <div className="col-md-6 mb-4">
           {/* Spacer to force scroll if needed, or just normal layout */}
           <div style={{ height: '50px' }}></div>
           <Box
            ref={boxRef}
            sx={{
              p: 4,
              border: '1px solid',
              borderColor: 'secondary.main',
              borderRadius: 2,
              background: 'background.paper',
            }}
          >
            <Typography variant="h5" gutterBottom color="secondary">
              GSAP ScrollTrigger
            </Typography>
            <Typography>
              This box slides in when in view!
            </Typography>
          </Box>
        </div>
      </div>
    </Container>
  );
};

export default TestSetup;
