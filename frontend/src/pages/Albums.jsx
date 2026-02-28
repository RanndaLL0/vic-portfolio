import { useState } from 'react'
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Button,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  useToast,
  Spinner,
  Center,
  VStack,
} from '@chakra-ui/react'
import { AddIcon } from '@chakra-ui/icons'
import AlbumCard from '../components/AlbumCard'
import { useAlbums } from '../hooks/useData'
import { albumsApi } from '../services/api'

function Albums() {
  const { albums, loading, error, refetch } = useAlbums()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [newAlbum, setNewAlbum] = useState({ name: '', description: '' })
  const [isCreating, setIsCreating] = useState(false)
  const toast = useToast()

  const handleCreateAlbum = async () => {
    if (!newAlbum.name.trim()) {
      toast({
        title: 'Nome obrigatório',
        status: 'warning',
        duration: 3000,
      })
      return
    }

    try {
      setIsCreating(true)
      await albumsApi.create(newAlbum)
      toast({
        title: 'Álbum criado!',
        status: 'success',
        duration: 3000,
      })
      setNewAlbum({ name: '', description: '' })
      onClose()
      refetch()
    } catch (error) {
      toast({
        title: 'Erro ao criar álbum',
        status: 'error',
        duration: 3000,
      })
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box
        bgGradient="linear(to-br, purple.500, brand.600)"
        color="white"
        py={16}
        mb={8}
      >
        <Container maxW="container.xl">
          <VStack spacing={4} textAlign="center">
            <Heading
              as="h1"
              size="2xl"
              fontFamily="heading"
              fontWeight="bold"
            >
              Álbuns
            </Heading>
            <Text fontSize="xl" opacity={0.9}>
              Coleções organizadas de obras de arte
            </Text>
            <Button
              leftIcon={<AddIcon />}
              size="lg"
              colorScheme="whiteAlpha"
              borderRadius="full"
              onClick={onOpen}
            >
              Criar Álbum
            </Button>
          </VStack>
        </Container>
      </Box>

      {/* Albums Grid */}
      <Container maxW="container.xl" pb={20}>
        {loading ? (
          <Center py={20}>
            <Spinner size="xl" color="brand.500" thickness="4px" />
          </Center>
        ) : error ? (
          <Center py={20}>
            <Text color="red.500">Erro ao carregar álbuns: {error}</Text>
          </Center>
        ) : albums.length === 0 ? (
          <Center py={20}>
            <VStack spacing={4}>
              <Text color="gray.500" fontSize="lg">
                Nenhum álbum criado ainda.
              </Text>
              <Button
                leftIcon={<AddIcon />}
                variant="primary"
                borderRadius="full"
                onClick={onOpen}
              >
                Criar primeiro álbum
              </Button>
            </VStack>
          </Center>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
            {albums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </SimpleGrid>
        )}
      </Container>

      {/* Create Album Modal */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Criar Novo Álbum</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Nome do Álbum</FormLabel>
                <Input
                  placeholder="Ex: Retratos 2024"
                  value={newAlbum.name}
                  onChange={(e) => setNewAlbum({ ...newAlbum, name: e.target.value })}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Descrição</FormLabel>
                <Textarea
                  placeholder="Uma breve descrição do álbum..."
                  value={newAlbum.description}
                  onChange={(e) => setNewAlbum({ ...newAlbum, description: e.target.value })}
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleCreateAlbum}
              isLoading={isCreating}
            >
              Criar Álbum
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  )
}

export default Albums
