import { Box, Button, Container, FormControl, FormLabel, Input, Textarea, Stack, Heading } from '@chakra-ui/react';
import { useState } from 'react';

export default function Contact() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Gracias por contactarnos. Responderemos a: ${email}`);
  };

  return (
    <Container maxW={'lg'} py={20}>
      <Stack spacing={8}>
        <Heading textAlign="center">¿Listo para empezar?</Heading>
        <Box bg="white" p={8} rounded="xl" shadow="lg" border="1px solid" borderColor="gray.100">
          <form onSubmit={handleSubmit}>
            <Stack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Nombre</FormLabel>
                <Input placeholder="Tu nombre" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Email</FormLabel>
                <Input 
                  type="email" 
                  placeholder="tu@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Mensaje</FormLabel>
                <Textarea placeholder="Cuéntanos sobre tu proyecto" />
              </FormControl>
              <Button colorScheme="blue" type="submit" w="full">Enviar Mensaje</Button>
            </Stack>
          </form>
        </Box>
      </Stack>
    </Container>
  );
}