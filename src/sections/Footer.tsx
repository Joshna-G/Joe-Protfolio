import { useRef, useLayoutEffect } from 'react';
import { Box, Container, Typography, Button, IconButton, Grid, TextField, InputLabel, Select, MenuItem, FormControl } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LanguageIcon from '@mui/icons-material/Language';
import contactBg from '../assets/contact-bg.png';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        // Parallax Effect
        gsap.to(bgRef.current, {
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
                trigger: parallaxRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    }, parallaxRef);
    return () => ctx.revert();
  }, []);

  return (
    <Box>
        {/* --- SECTION 1: Parallax Header --- */}
        <Box 
            ref={parallaxRef} 
            sx={{ 
                position: 'relative', 
                height: '90vh', 
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                color: 'white',
                bgcolor: 'black'
            }}
        >
             {/* Background Image */}
             <Box
                sx={{
                    position: 'absolute',
                    top: '-10%',
                    left: 0,
                    width: '100%',
                    height: '120%',
                    zIndex: 0
                }}
            >
                <img 
                    ref={bgRef}
                    src={contactBg} 
                    alt="Hands Reaching"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'grayscale(100%) brightness(0.4)' 
                    }}
                />
            </Box>

            {/* Content Layer - Split Layout */}
            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, pt: 10 }}>
                <Grid container spacing={4} alignItems="center">
                    {/* Left: Title */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography variant="h1" sx={{ 
                            fontSize: { xs: '3.5rem', md: '7rem' }, 
                            fontWeight: 900, 
                            lineHeight: 0.9,
                            textTransform: 'uppercase',
                            textAlign: { xs: 'center', md: 'left' }
                        }}>
                            LET'S <Box component="span" sx={{ color: '#ccf381' }}>WORK</Box><br />
                            TOGETHER
                        </Typography>
                    </Grid>
                    
                    {/* Right: Subtext & CTA */}
                    <Grid size={{ xs: 12, md: 6 }} sx={{ textAlign: { xs: 'center', md: 'right' }, mt: { xs: 4, md: 20 } }}>
                         <Typography variant="h5" sx={{ 
                            maxWidth: '400px', 
                            ml: { md: 'auto' }, // Align to right
                            mr: { xs: 'auto', md: 0 },
                            mb: 4, 
                            opacity: 0.9, 
                            fontWeight: 300,
                            fontSize: '1.4rem'
                        }}>
                            Have a project in mind? We'd love to hear about it. Let's create something great together!
                        </Typography>

                        <Button 
                            href="#contact"
                            variant="outlined" 
                            sx={{ 
                                color: '#ccf381', 
                                borderColor: '#ccf381',
                                borderRadius: '50px',
                                px: 6,
                                py: 2,
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                borderWidth: '2px',
                                '&:hover': {
                                    bgcolor: '#ccf381',
                                    color: 'black',
                                    borderColor: '#ccf381',
                                    borderWidth: '2px'
                                }
                            }}
                        >
                            GET IN TOUCH
                        </Button>
                    </Grid>
                </Grid>
            </Container>
        </Box>

        {/* --- SECTION 2: Contact Form --- */}
        <Box id="contact" sx={{ py: 15, bgcolor: 'background.default' }}>
            <Container maxWidth="xl">
                <Grid container spacing={8} alignItems="center">
                    
                    {/* Left: Portrait Image */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Box
                           component="img"
                           src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&q=80"
                           alt="Professional Portrait"
                           sx={{
                               width: '80%',
                               height: '700px',
                               objectFit: 'cover',
                               borderRadius: '20px',
                               display: 'block',
                               mx: 'auto',
                               boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                           }}
                        />
                    </Grid>

                    {/* Right: Form */}
                    <Grid size={{ xs: 12, md: 7 }}>
                         <Box sx={{ mb: 6 }}>
                            <Typography variant="h2" gutterBottom sx={{ textTransform: 'uppercase', fontWeight: 800 }}>
                                Let's build something impactful
                            </Typography>
                         </Box>

                         <Box component="form" noValidate autoComplete="off">
                            <Grid container spacing={4}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <InputLabel sx={{ color: 'text.primary', mb: 1, fontWeight: 600 }}>Name</InputLabel>
                                    <TextField 
                                        fullWidth 
                                        placeholder="Joe" 
                                        variant="filled"
                                        InputProps={{ disableUnderline: true, sx: { borderRadius: 2, bgcolor: 'action.hover' } }} 
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <InputLabel sx={{ color: 'text.primary', mb: 1, fontWeight: 600 }}>Email</InputLabel>
                                    <TextField 
                                        fullWidth 
                                        placeholder="joe@gmail.com" 
                                        variant="filled"
                                        InputProps={{ disableUnderline: true, sx: { borderRadius: 2, bgcolor: 'action.hover' } }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <InputLabel sx={{ color: 'text.primary', mb: 1, fontWeight: 600 }}>Service Needed ?</InputLabel>
                                     <FormControl fullWidth variant="filled">
                                        <Select
                                            displayEmpty
                                            defaultValue=""
                                            disableUnderline
                                            sx={{ borderRadius: 2, bgcolor: 'action.hover', color: 'text.secondary' }}
                                        >
                                            <MenuItem value="" disabled>Select...</MenuItem>
                                            <MenuItem value="uiux">UI/UX Design</MenuItem>
                                            <MenuItem value="webdev">Web Development</MenuItem>
                                            <MenuItem value="motion">Motion Design</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <InputLabel sx={{ color: 'text.primary', mb: 1, fontWeight: 600 }}>What Can I Help You...</InputLabel>
                                    <TextField 
                                        fullWidth 
                                        multiline 
                                        rows={4} 
                                        placeholder="Hello, I'd like to enquire about..." 
                                        variant="filled"
                                        InputProps={{ disableUnderline: true, sx: { borderRadius: 2, bgcolor: 'action.hover' } }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12 }} sx={{ mt: 4, mb: 2 }}>
                                    <Button 
                                        variant="contained" 
                                        size="small"
                                        sx={{ 
                                            borderRadius: '50px', 
                                            py: 2, 
                                            bgcolor: '#fff', 
                                            color: 'black',
                                            fontSize: '1.1rem',
                                            fontWeight: 800,
                                            letterSpacing: '0.05em',
                                            textTransform: 'uppercase',
                                            boxShadow: 'none',
                                            '&:hover': {
                                                bgcolor: '#ccf381',
                                                boxShadow: '0 10px 20px rgba(204, 243, 129, 0.3)'
                                            }
                                        }}
                                    >
                                        Submit
                                    </Button>
                                </Grid>
                            </Grid>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>


        {/* --- SECTION 3: Blue Footer Bar --- */}
        <Box sx={{ bgcolor: '#d0ff71', py: 6, color: 'black' }}>
            <Container maxWidth="xl">
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
                    
                    {/* Left: Email */}
                    <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                        <Typography variant="overline" sx={{ opacity: 0.8 }}>Email :</Typography>
                        <Typography variant="h6" fontWeight="bold">joshna@example.com</Typography>
                    </Box>

                     {/* Center: Phone */}
                     <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="overline" sx={{ opacity: 0.8 }}>Call Today :</Typography>
                        <Typography variant="h6" fontWeight="bold">+91 8668060XXX</Typography>
                    </Box>

                    {/* Right: Socials */}
                    <Box sx={{ textAlign: { xs: 'center', md: 'right' } }}>
                        <Typography variant="overline" sx={{ opacity: 0.8, display: 'block', mb: 1 }}>Social :</Typography>
                        <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-end' } }}>
                            <IconButton sx={{ color: 'black', bgcolor: 'rgba(255,255,255,0.1)', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>
                                <TwitterIcon />
                            </IconButton>
                            <IconButton sx={{ color: 'black', bgcolor: 'rgba(255,255,255,0.1)', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>
                                <InstagramIcon />
                            </IconButton>
                            <IconButton sx={{ color: 'black', bgcolor: 'rgba(255,255,255,0.1)', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>
                                <LinkedInIcon />
                            </IconButton>
                            <IconButton sx={{ color: 'black', bgcolor: 'rgba(255,255,255,0.1)', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>
                                <LanguageIcon />
                            </IconButton>
                        </Box>
                    </Box>
                </Box>
                
                {/* Copyright Line */}
                <Box sx={{ mt: 8, pt: 4, borderTop: '1px solid rgba(255,255,255,0.2)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        © Copyright {new Date().getFullYear()}. All Rights Reserved by <span style={{ textDecoration: 'underline' }}>oldshen</span>
                    </Typography>
                     <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        Created by <span style={{ fontWeight: 'bold' }}>Joshna</span>
                    </Typography>
                </Box>
            </Container>
        </Box>
    </Box>
  );
};

export default Footer;
