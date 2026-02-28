import Masonry from 'react-masonry-css'
import { Box, Spinner, Center, Text } from '@chakra-ui/react'
import ArtCard from './ArtCard'

const breakpointColumns = {
  default: 5,
  1400: 4,
  1100: 3,
  700: 2,
  500: 1
}

function MasonryGrid({ arts, loading, error }) {
  if (loading) {
    return (
      <Center py={20}>
        <Spinner size="xl" color="brand.500" thickness="4px" />
      </Center>
    )
  }

  if (error) {
    return (
      <Center py={20}>
        <Text color="red.500">Erro ao carregar artes: {error}</Text>
      </Center>
    )
  }

  if (!arts || arts.length === 0) {
    return (
      <Center py={20}>
        <Text color="gray.500" fontSize="lg">
          Nenhuma arte encontrada. Comece adicionando sua primeira obra!
        </Text>
      </Center>
    )
  }

  return (
    <Box>
      <Masonry
        breakpointCols={breakpointColumns}
        className="masonry-grid"
        columnClassName="masonry-grid_column"
      >
        {arts.map((art) => (
          <ArtCard key={art.id} art={art} />
        ))}
      </Masonry>
    </Box>
  )
}

export default MasonryGrid
