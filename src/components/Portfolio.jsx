import { Box, Container, Heading, SimpleGrid, Image, Text, Stack } from '@chakra-ui/react';

const PROJECTS = [
  { title: 'E-commerce Fit', category: 'Tienda Online', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80' },
  { title: 'Estudio Jurídico', category: 'Web Corporativa', img: 'https://images.unsplash.com/photo-1454165833767-027ffea9e778?w=500&q=80' },
  { title: 'Bolso en Ruta', category: 'Blog de Viajes', img: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=500&q=80' },
];

export default function Portfolio() {
  return (
    <Container maxW={'6xl'} py={20}>
      <Stack spacing={4} textAlign={'center'} mb={12}>
        <Heading fontSize={'3xl'}>Nuestros Proyectos</Heading>
        <Text color={'gray.600'}>Algunos de los trabajos que hemos desarrollado recientemente.</Text>
      </Stack>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
        {PROJECTS.map((project) => (
          <Box key={project.title} overflow="hidden" rounded="xl" role="group" cursor="pointer">
            <Image
              src={project.img}
              alt={project.title}
              transition="all 0.3s ease-in-out"
              _groupHover={{ transform: 'scale(1.1)' }}
            />
            <Box p={4} bg="white">
              <Text fontWeight="bold">{project.title}</Text>
              <Text fontSize="sm" color="blue.500">{project.category}</Text>
            </Box>
          </Box>
        ))}
      </SimpleGrid>
    </Container>
  );
}