import { 
  Box, 
  SimpleGrid, 
  Icon, 
  Text, 
  Stack, 
  Flex, 
  Container, 
  Heading, 
  Button 
} from '@chakra-ui/react';
import { EditIcon, SearchIcon, ViewIcon } from '@chakra-ui/icons';

const SERVICES = [
  {
    title: 'Diseño Web',
    text: 'Sitios web únicos, modernos y autogestionables, adaptados 100% a tus necesidades y dispositivos móviles.',
    icon: EditIcon,
  },
  {
    title: 'Posicionamiento SEO',
    text: 'Optimizamos tu contenido para que aparezcas en los primeros resultados de búsqueda de Google y atraigas clientes.',
    icon: SearchIcon,
  },
  {
    title: 'Mantenimiento',
    text: 'Cuidamos tu sitio para que siempre esté actualizado, seguro y funcionando a la máxima velocidad.',
    icon: ViewIcon,
  },
];

export default function Services() {
  return (
    <Box id="servicios" p={4} bg={'gray.50'} py={24}>
      <Container maxW={'6xl'}>
        
        {/* Encabezado */}
        <Stack spacing={4} as={Container} maxW={'3xl'} textAlign={'center'} mb={16}>
          <Text
            textTransform={'uppercase'}
            color={'blue.400'}
            fontWeight={600}
            fontSize={'sm'}
            bg={'blue.50'}
            p={2}
            alignSelf={'center'}
            rounded={'md'}>
            Nuestra Especialidad
          </Text>
          <Heading fontSize={{ base: '3xl', md: '4xl' }} color="gray.800">
            ¿Qué hacemos en Moderna Webs?
          </Heading>
          <Text color={'gray.600'} fontSize={'lg'}>
            Ofrecemos soluciones integrales para que tu negocio crezca en el entorno digital de forma constante.
          </Text>
        </Stack>

        {/* Grilla de tarjetas */}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
          {SERVICES.map((service) => (
            <Stack
              key={service.title}
              bg={'white'}
              boxShadow={'2xl'}
              p={10}
              rounded={'3xl'}
              align={'center'}
              textAlign={'center'}
              _hover={{ 
                transform: 'translateY(-10px)',
                transition: 'all 0.3s ease',
                borderColor: 'blue.400',
                borderWidth: '1px'
              }}
              border="1px solid transparent"
            >
              <Flex
                w={16}
                h={16}
                align={'center'}
                justify={'center'}
                color={'white'}
                rounded={'full'}
                bgGradient="linear(to-br, blue.400, blue.600)"
                mb={6}
              >
                <Icon as={service.icon} w={8} h={8} />
              </Flex>
              <Text fontWeight={700} fontSize={'2xl'} mb={2} color="gray.700">
                {service.title}
              </Text>
              <Text color={'gray.600'} lineHeight={1.6}>
                {service.text}
              </Text>
            </Stack>
          ))}
        </SimpleGrid>

        {/* Llamada a la acción final */}
        <Flex justify="center" mt={16}>
          <Button
            rounded={'full'}
            size={'lg'}
            fontWeight={'bold'}
            px={10}
            colorScheme={'blue'}
            bg={'blue.500'}
            _hover={{ bg: 'blue.600', shadow: 'lg' }}>
            Quiero una asesoría gratuita
          </Button>
        </Flex>

      </Container>
    </Box>
  );
}