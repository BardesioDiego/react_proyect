import { Box } from '@chakra-ui/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <Box bg="gray.50">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </Box>
  );
}

export default App;