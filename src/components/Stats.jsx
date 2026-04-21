import { Box, chakra, SimpleGrid, Stat, StatLabel, StatNumber, Container } from '@chakra-ui/react';

export default function Stats() {
  return (
    <Box bg="blue.600" color="white" py={10}>
      <Container maxW={'6xl'}>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 5, lg: 8 }}>
          <Stat textAlign="center">
            <StatLabel fontWeight="medium">Proyectos Finalizados</StatLabel>
            <StatNumber fontSize="4xl" fontWeight="bold">+50</StatNumber>
          </Stat>
          <Stat textAlign="center">
            <StatLabel fontWeight="medium">Clientes Satisfechos</StatLabel>
            <StatNumber fontSize="4xl" fontWeight="bold">100%</StatNumber>
          </Stat>
          <Stat textAlign="center">
            <StatLabel fontWeight="medium">Años de Experiencia</StatLabel>
            <StatNumber fontSize="4xl" fontWeight="bold">+5</StatNumber>
          </Stat>
        </SimpleGrid>
      </Container>
    </Box>
  );
}