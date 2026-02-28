import { useState, useMemo } from 'react'
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  InputGroup,
  InputLeftElement,
  Input,
  Tag,
  TagLabel,
  TagCloseButton,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { SearchIcon } from '@chakra-ui/icons'
import MasonryGrid from '../components/MasonryGrid'
import { useArts } from '../hooks/useData'

function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const { arts, loading, error } = useArts()

  // Extrair todas as tags únicas das artes existentes
  const availableTags = useMemo(() => {
    const allTags = arts.flatMap(art => art.tags || [])
    return [...new Set(allTags)].sort()
  }, [arts])

  const filteredArts = arts.filter(art => {
    const matchesSearch = searchTerm === '' || 
      art.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesTag = selectedTag === '' || art.tags?.includes(selectedTag)
    
    return matchesSearch && matchesTag
  })

  return (
    <Box>
      {/* Hero Section */}
      <Box
        bgGradient="linear(to-br, brand.500, purple.600)"
        color="white"
        py={16}
        mb={8}
      >
        <Container maxW="container.xl">
          <VStack spacing={6} textAlign="center">
            <Heading
              as="h1"
              size="2xl"
              fontFamily="heading"
              fontWeight="bold"
            >
              Galeria de Arte
            </Heading>
            <Text fontSize="xl" maxW="600px" opacity={0.9}>
              Explore uma coleção única de obras de arte. Cada peça conta uma história.
            </Text>

            {/* Search */}
            <InputGroup maxW="500px" size="lg">
              <InputLeftElement pointerEvents="none">
                <SearchIcon color="gray.400" />
              </InputLeftElement>
              <Input
                placeholder="Buscar artes..."
                bg="white"
                color="gray.800"
                borderRadius="full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                _placeholder={{ color: 'gray.400' }}
              />
            </InputGroup>
          </VStack>
        </Container>
      </Box>

      {/* Gallery */}
      <Container maxW="container.xl" pb={20}>
        {/* Tags Filter */}
        {availableTags.length > 0 && (
          <Box mb={6}>
            <HStack mb={3} justify="space-between" align="center">
              <Text fontSize="sm" color="gray.500" fontWeight="medium">
                Filtrar por tag:
              </Text>
              {selectedTag && (
                <Tag
                  size="sm"
                  colorScheme="pink"
                  cursor="pointer"
                  onClick={() => setSelectedTag('')}
                >
                  <TagLabel>Limpar filtro</TagLabel>
                  <TagCloseButton />
                </Tag>
              )}
            </HStack>
            <Wrap spacing={2}>
              {availableTags.map((tag) => (
                <WrapItem key={tag}>
                  <Tag
                    size="md"
                    borderRadius="full"
                    variant={selectedTag === tag ? 'solid' : 'outline'}
                    colorScheme="pink"
                    cursor="pointer"
                    onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                    _hover={{ 
                      transform: 'scale(1.05)',
                      boxShadow: 'sm'
                    }}
                    transition="all 0.2s"
                  >
                    <TagLabel>{tag}</TagLabel>
                  </Tag>
                </WrapItem>
              ))}
            </Wrap>
          </Box>
        )}

        <Text color="gray.600" mb={6}>
          {filteredArts.length} {filteredArts.length === 1 ? 'arte encontrada' : 'artes encontradas'}
          {selectedTag && ` com a tag "${selectedTag}"`}
        </Text>

        <MasonryGrid arts={filteredArts} loading={loading} error={error} />
      </Container>
    </Box>
  )
}

export default Home
