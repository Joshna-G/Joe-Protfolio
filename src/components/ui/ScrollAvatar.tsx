import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import WavingHandIcon from '@mui/icons-material/WavingHand';

gsap.registerPlugin(ScrollTrigger);

const ScrollAvatar = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [showHi, setShowHi] = useState(false);

  // Toggle Hi/Hand animation
  useEffect(() => {
     const interval = setInterval(() => {
         setShowHi(prev => !prev);
     }, 2000);
     return () => clearInterval(interval);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: 'body',
          start: 'top top', 
          endTrigger: '#services', 
          end: 'bottom bottom', 
          scrub: 0.5,
        }
      });
      
      tl.to('.hero-badge', { opacity: 0, duration: 0.2 }, 0);

      // Stage 1: Hero (Center) -> About (Left)
      tl.to(containerRef.current, {
        top: '50%', 
        left: '25%', // Left Column (About)
        xPercent: -50,
        yPercent: -50,
        width: '350px',
        height: '450px',
        ease: 'power1.inOut', 
        duration: 2, 
      }, 'stage1')
      .to(cardRef.current, {
        rotationY: 180, // Flip Left-to-Right (Back Face)
        ease: 'power1.inOut',
        duration: 2,
      }, 'stage1')

      // Stage 2: About (Left) -> Services (Right)
      .to(containerRef.current, {
          left: '75%', // Right Column (Services)
          top: '15%',  // High position for Services
          yPercent: 0,
          width: '400px', 
          height: '500px',
          ease: 'power1.inOut',
          duration: 2,
      }, 'stage2')
      .to(cardRef.current, {
          rotationY: 360,
          ease: 'power1.inOut',
          duration: 2,
      }, 'stage2')

      // Hold Phase
      .to({}, { duration: 3 })

       .to(containerRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 1, 
          ease: 'power2.in'
      })
       .to(containerRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 1, 
          ease: 'power2.in'
      })
       .to(containerRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 1, 
          ease: 'power2.in'
      })
       .to(containerRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 1, 
          ease: 'power2.in'
      })
       .to(containerRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 1, 
          ease: 'power2.in'
      })
       .to(containerRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 1, 
          ease: 'power2.in'
      })
      // Fade Out Phase (Early Exit)
      .to(containerRef.current, {
          y: -50, 
          opacity: 0,
          scale: 0.9,
          duration: 1, 
          ease: 'power2.in'
      })
      
      // Dead Zone (Crucial: Keeps it hidden during the last fraction of scroll)
      .to({}, { duration: 2 });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <Box
        ref={containerRef}
        sx={{
            position: 'fixed',
            zIndex: 5, 
            perspective: '1500px',
            pointerEvents: 'none',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '300px',
            height: '400px',
        }}
    >
        {/* Animated Badge - Only for Hero */}
        <Box
            className="hero-badge"
            sx={{
                position: 'absolute',
                bottom: '-2px',
                left: '-20px',
                width: '80px',
                height: '80px',
                bgcolor: '#5c6cff', // Blue/Purple Accent
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 32px rgba(92, 108, 255, 0.4)',
                zIndex: 10,
                border: '4px solid rgba(255,255,255,0.1)',
                overflow: 'hidden'
            }}
        >
            <AnimatePresence mode="wait">
                {showHi ? (
                    <Typography
                        key="text"
                        component={motion.span}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.5rem' }}
                    >
                        Hi
                    </Typography>
                ) : (
                    <Box
                        key="icon"
                        component={motion.div}
                        initial={{ scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 30 }}
                    >
                        <WavingHandIcon sx={{ color: 'white', fontSize: '2rem' }} />
                    </Box>
                )}
            </AnimatePresence>
        </Box>

        <Box
            ref={cardRef}
            className="card-inner"
            sx={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
            }}
        >
            {/* Front Face (Hero & Services) */}
            <Box
                sx={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '20px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}
            />
            
            {/* Back Face (About) */}
            <Box
                sx={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '20px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    border: '1px solid rgba(255,255,255,0.1)',
                }}
            />
        </Box>
    </Box>
  );
};

export default ScrollAvatar;
