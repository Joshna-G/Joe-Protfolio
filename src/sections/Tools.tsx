import { Box, Container, Typography } from '@mui/material';
import SectionWrapper from '../components/ui/Section';
import { FaReact, FaNodeJs, FaHtml5, FaCss3, FaBootstrap, FaRocket } from 'react-icons/fa';
import { 
    SiNextdotjs, SiTailwindcss, SiExpress, SiMysql, SiVite, 
    SiTypescript, SiPhp, SiFirebase, SiVercel, 
    SiCanva, SiMongodb, SiMui, SiXampp 
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const tools = [
    { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
    { name: 'React.js', icon: FaReact, color: '#61DAFB' },
    { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
    { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS', icon: FaCss3, color: '#1572B6' },
    { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
    { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Express.js', icon: SiExpress, color: '#FFFFFF' },
    { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    { name: 'Vite', icon: SiVite, color: '#646CFF' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'PHP', icon: SiPhp, color: '#777BB4' },
    { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    { name: 'Vercel', icon: SiVercel, color: '#FFFFFF' },
    { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
    { name: 'Antigravity', icon: FaRocket, color: '#ccf381' }, // Custom color for Antigravity
    { name: 'Canva', icon: SiCanva, color: '#00C4CC' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Material UI', icon: SiMui, color: '#007FFF' },
    { name: 'XAMPP', icon: SiXampp, color: '#FB7A24' },
];

const Tools = () => {
    return (
        <SectionWrapper id="tools">
            <Container maxWidth="xl" sx={{ py: 10, overflow: 'hidden' }}>
                <Box sx={{ mb: 8, textAlign: 'center' }}>
                    <Typography 
                        variant="h2" 
                        sx={{ 
                            fontWeight: 800, 
                            mb: 2,
                            textTransform: 'uppercase',
                            fontSize: { xs: '2.5rem', md: '3.5rem' }
                        }}
                    >
                        Tools & <Box component="span" sx={{ color: '#ccf381' }}>Technologies</Box>
                    </Typography>
                    <Typography 
                        variant="h6" 
                        sx={{ 
                            color: 'text.secondary', 
                            maxWidth: '600px', 
                            mx: 'auto',
                            fontWeight: 400
                        }}
                    >
                        A look at the modern tools I use to build digital experiences.
                    </Typography>
                </Box>

                {/* Marquee Container */}
                <Box 
                    sx={{ 
                        position: 'relative',
                        width: '100vw',
                        left: '50%',
                        right: '50%',
                        marginLeft: '-50vw',
                        marginRight: '-50vw',
                        maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                        py: 4
                    }}
                >
                    <Box 
                        sx={{ 
                            display: 'flex', 
                            width: 'max-content',
                            gap: 8,
                            animation: 'marquee 40s linear infinite',
                            '@keyframes marquee': {
                                '0%': { transform: 'translateX(0)' },
                                '100%': { transform: 'translateX(-50%)' }
                            },
                             '&:hover': {
                                animationPlayState: 'paused'
                            }
                        }}
                    >
                        {/* Render twice for seamless loop */}
                        {[...tools, ...tools].map((tool, index) => (
                            <Box 
                                key={`${tool.name}-${index}`}
                                sx={{ 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    alignItems: 'center', 
                                    gap: 2,
                                    opacity: 0.5,
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer',
                                    '&:hover': {
                                        opacity: 1,
                                        transform: 'translateY(-5px)',
                                        '& .icon': {
                                            filter: `drop-shadow(0 0 20px ${tool.color})`
                                        }
                                    }
                                }}
                            >
                                <Box 
                                    className="icon"
                                    sx={{ 
                                        fontSize: '4rem', 
                                        color: tool.color,
                                        transition: 'filter 0.3s ease'
                                    }}
                                >
                                    <tool.icon />
                                </Box>
                                <Typography 
                                    variant="button" 
                                    sx={{ 
                                        color: 'text.secondary', 
                                        fontWeight: 600,
                                        letterSpacing: '0.05em'
                                    }}
                                >
                                    {tool.name}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Container>
        </SectionWrapper>
    );
};

export default Tools;
