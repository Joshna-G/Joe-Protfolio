import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Footer from './sections/Footer';
import Header from './components/layout/Header';
import CustomCursor from './components/ui/CustomCursor';
import ScrollAvatar from './components/ui/ScrollAvatar';
import Tools from './sections/Tools';
import { Box } from '@mui/material';

function App() {
  return (
    <Box component="main" sx={{ position: 'relative', width: '100%', cursor: 'none' }}>
      <CustomCursor />
      <Header />
      <ScrollAvatar />
      
      <Hero />
      <About />
      <Services />
      <Projects />
      <Tools />
      <Footer />
    </Box>
  );
}

export default App;
