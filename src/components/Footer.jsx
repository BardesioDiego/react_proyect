import { Box, Container, Stack, Text, IconButton, Flex } from '@chakra-ui/react';
import { FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa'; // Necesitas npm install react-icons

export default function Footer() {
  return (
    <Box bg="gray.900" color="gray.200">
      <Container maxW={'6xl'} py={10}>
        <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align="center">
          <Text fontWeight="bold" fontSize="lg" color="white">
            MODERNA<Text as="span" color="blue.400">WEBS</Text>
          </Text>
          <Text fontSize="sm">© 2026 Moderna Webs. Todos los derechos reservados.</Text>
          <Stack direction={'row'} spacing={6} mt={{ base: 4, md: 0 }}>
            <IconButton label="Instagram" icon={<FaInstagram />} variant="ghost" _hover={{ color: 'blue.400' }} />
            <IconButton label="LinkedIn" icon={<FaLinkedin />} variant="ghost" _hover={{ color: 'blue.400' }} />
          </Stack>
        </Flex>
      </Container>
    </Box>
  );
}