import { Box } from '@chakra-ui/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

function App() {
  return (
    <Box bg="gray.50">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <Contact />
    </Box>
  );
}

export default App;