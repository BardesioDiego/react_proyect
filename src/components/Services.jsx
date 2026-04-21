import { Box, SimpleGrid, Icon, Text, Stack, Flex, Container, Heading } from '@chakra-ui/react';
import { EditIcon, SearchIcon, ViewIcon } from '@chakra-ui/icons';

const SERVICES = [
  {
    title: 'Diseño Web',
    text: 'Sitios web únicos y autogestionables adaptados a tus necesidades.',
    icon: EditIcon,
  },
  {
    title: 'Posicionamiento SEO',
    text: 'Aparece en los primeros resultados de búsqueda de Google.',
    icon: SearchIcon,
  },
  {
    title: 'Mantenimiento',
    text: 'Cuidamos tu sitio para que siempre esté actualizado y seguro.',
    icon: ViewIcon,
  },
];

export default function Services() {
  return (
    <Box p={4} bg={'gray.50'} py={20}>
      <Container maxW={'6xl'}>
        <Heading textAlign="center" mb={12} color="gray.800">
          ¿Qué hacemos en Moderna Webs?
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
          {SERVICES.map((service) => (
            <Stack
              key={service.title}
              bg={'white'}
              boxShadow={'xl'}
              p={10}
              rounded={'2xl'}
              align={'center'}
              textAlign={'center'}
              _hover={{ transform: 'scale(1.05)', transition: '0.3s' }}
            >
              <Flex
                w={16}
                h={16}
                align={'center'}
                justify={'center'}
                color={'white'}
                rounded={'full'}
                bg={'blue.500'}
                mb={1}
              >
                <Icon as={service.icon} w={10} h={10} />
              </Flex>
              <Text fontWeight={700} fontSize={'xl'}>
                {service.title}
              </Text>
              <Text color={'gray.600'}>{service.text}</Text>
            </Stack>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}