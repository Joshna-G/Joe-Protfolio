import { useState, useEffect } from 'react';
import { AppBar, Box, Container, Toolbar, Link, Typography, Avatar } from '@mui/material';
import MagneticButton from '../ui/Button';

const Header = () => {
  const navLinks = ['Home', 'About', 'Projects', 'Services'];
  const [scrollDirection, setScrollDirection] = useState('up');
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up');
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <AppBar 
        position="fixed" 
        color="transparent" 
        elevation={0}
        sx={{ 
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            transition: 'all 0.3s ease',
            height: 80,
            justifyContent: 'center'
        }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            
            {/* Left: Profile Picture (Visible on Scroll Up) */}
            <Box sx={{ width: 200, display: 'flex', alignItems: 'center' }}>
                <Box 
                    sx={{ 
                        opacity: scrollDirection === 'up' ? 1 : 0,
                        transform: scrollDirection === 'up' ? 'translateY(0)' : 'translateY(-20px)',
                        transition: 'all 0.4s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2
                    }}
                >
                     <Avatar 
                        src="https://images.unsplash.com/photo-1556157382-97eda2d62296" 
                        alt="Profile"
                        sx={{ width: 45, height: 45, border: '2px solid rgba(255,255,255,0.1)' }}
                     />
                     <Box>
                         <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1 }}>
                             JOSHNA
                         </Typography>
                         <Typography variant="body2" fontWeight="bold" sx={{ color: 'white' }}>
                             Software Developer
                         </Typography>
                     </Box>
                </Box>
            </Box>

            {/* Center: Dynamic Content */}
            <Box 
                sx={{ 
                    position: 'absolute', 
                    left: '50%', 
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {/* STATE 1: Navbar Links (Scroll DOWN) */}
                <Box 
                    sx={{ 
                        display: 'flex', 
                        gap: 1, 
                        opacity: scrollDirection === 'down' ? 1 : 0,
                        visibility: scrollDirection === 'down' ? 'visible' : 'hidden',
                        transform: scrollDirection === 'down' ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.4s ease',
                        position: 'absolute', // Stack on top of each other
                        bgcolor: 'rgba(255,255,255,0.05)', 
                        p: 0.5, 
                        borderRadius: 50,
                        backdropFilter: 'blur(20px)',
                        minWidth: 'max-content'
                    }}
                >
                    {navLinks.map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`} 
                            underline="none"
                            color="text.secondary"
                            sx={{ 
                                px: 2.5, 
                                py: 0.75, 
                                borderRadius: 4, 
                                fontSize: '0.9rem',
                                transition: 'all 0.3s',
                                '&:hover': {
                                    color: 'white',
                                    bgcolor: 'rgba(255,255,255,0.1)'
                                }
                            }}
                        >
                            {item}
                        </Link>
                    ))}
                </Box>

                {/* STATE 2: Available For Work (Scroll UP) */}
                <Box 
                    sx={{ 
                         display: 'flex', 
                         alignItems: 'center', 
                         gap: 1.5,
                         opacity: scrollDirection === 'up' ? 1 : 0,
                         visibility: scrollDirection === 'up' ? 'visible' : 'hidden',
                         transform: scrollDirection === 'up' ? 'translateY(0)' : 'translateY(-20px)',
                         transition: 'all 0.4s ease',
                         position: 'absolute',
                         bgcolor: 'rgba(40,40,40,0.5)',
                         border: '1px solid rgba(255,255,255,0.1)',
                         px: 3, 
                         py: 1, 
                         borderRadius: 50,
                         minWidth: 'max-content'
                    }}
                >
                    <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                         <Box 
                            sx={{ 
                                width: 8, 
                                height: 8, 
                                bgcolor: '#ccf381', 
                                borderRadius: '50%',
                                boxShadow: '0 0 10px #ccf381'
                            }} 
                         />
                         <Box 
                            sx={{ 
                                position: 'absolute',
                                width: 8, 
                                height: 8, 
                                bgcolor: '#ccf381', 
                                borderRadius: '50%',
                                animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
                                '@keyframes ping': {
                                    '75%, 100%': {
                                        transform: 'scale(2)',
                                        opacity: 0
                                    }
                                }
                            }} 
                         />
                    </Box>
                    <Typography variant="body2" sx={{ color: 'white', fontWeight: 500, letterSpacing: '0.02em' }}>
                        Available for work
                    </Typography>
                </Box>
            </Box>

            {/* Right: Contact Button */}
            <Box sx={{ width: 200, display: 'flex', justifyContent: 'flex-end' }}>
                <MagneticButton variant="contained" size="small" href="#contact">
                    Let's Talk
                </MagneticButton>
            </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
