import { Box, Heading, Container, Text, Button, Stack, Flex } from '@chakra-ui/react';

export default function Hero() {
  return (
    <Box 
      bgGradient="linear(to-r, blue.600, blue.400)" 
      color="white" 
      py={{ base: 20, md: 32 }}
    >
      <Container maxW={'6xl'}>
        <Stack spacing={6} align={'center'} textAlign={'center'}>
          <Heading
            fontWeight={700}
            fontSize={{ base: '3xl', sm: '4xl', md: '6xl' }}
            lineHeight={'110%'}>
            Impulsamos tu presencia <br />
            <Text as={'span'} color={'blue.100'}>
              en el mundo digital
            </Text>
          </Heading>
          <Text color={'blue.50'} fontSize={'xl'} maxW={'3xl'}>
            Especialistas en diseño web moderno, SEO y estrategias digitales 
            para que tu negocio no pare de crecer.
          </Text>
          <Stack direction={'row'} spacing={4}>
            <Button
              bg={'white'}
              color={'blue.600'}
              rounded={'full'}
              px={8}
              _hover={{ bg: 'gray.100' }}>
              Nuestros Planes
            </Button>
            <Button
              variant={'outline'}
              color={'white'}
              rounded={'full'}
              px={8}
              _hover={{ bg: 'whiteAlpha.300' }}>
              Saber Más
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}