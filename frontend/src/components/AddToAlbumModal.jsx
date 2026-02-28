import { useState, useEffect } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  VStack,
  HStack,
  Text,
  Radio,
  RadioGroup,
  Input,
  useToast,
  Spinner,
  Box,
  Image,
  Divider,
} from '@chakra-ui/react'
import { AddIcon } from '@chakra-ui/icons'
import { albumsApi } from '../services/api'

function AddToAlbumModal({ isOpen, onClose, artId }) {
  const [albums, setAlbums] = useState([])
  const [selectedAlbum, setSelectedAlbum] = useState('')
  const [newAlbumName, setNewAlbumName] = useState('')
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingAlbums, setLoadingAlbums] = useState(true)
  const toast = useToast()

  useEffect(() => {
    if (isOpen) {
      fetchAlbums()
    }
  }, [isOpen])

  const fetchAlbums = async () => {
    try {
      setLoadingAlbums(true)
      const response = await albumsApi.getAll()
      setAlbums(response.data)
    } catch (error) {
      toast({
        title: 'Erro ao carregar álbuns',
        status: 'error',
        duration: 3000,
      })
    } finally {
      setLoadingAlbums(false)
    }
  }

  const handleSubmit = async () => {
    try {
      setLoading(true)

      let albumId = selectedAlbum

      // Se estiver criando novo álbum
      if (isCreatingNew && newAlbumName.trim()) {
        const response = await albumsApi.create({ name: newAlbumName.trim() })
        albumId = response.data.id
      }

      if (!albumId) {
        toast({
          title: 'Selecione ou crie um álbum',
          status: 'warning',
          duration: 3000,
        })
        return
      }

      // Adicionar arte ao álbum
      await albumsApi.addArt(albumId, artId)

      toast({
        title: 'Arte adicionada ao álbum!',
        status: 'success',
        duration: 3000,
      })

      onClose()
      setSelectedAlbum('')
      setNewAlbumName('')
      setIsCreatingNew(false)
    } catch (error) {
      toast({
        title: 'Erro ao adicionar ao álbum',
        description: error.response?.data?.error || 'Tente novamente',
        status: 'error',
        duration: 3000,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Adicionar ao Álbum</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {loadingAlbums ? (
            <Box textAlign="center" py={8}>
              <Spinner size="lg" color="brand.500" />
            </Box>
          ) : (
            <VStack align="stretch" spacing={4}>
              {albums.length > 0 && !isCreatingNew && (
                <RadioGroup value={selectedAlbum} onChange={setSelectedAlbum}>
                  <VStack align="stretch" spacing={2}>
                    {albums.map((album) => (
                      <Box
                        key={album.id}
                        p={3}
                        borderWidth={1}
                        borderRadius="lg"
                        borderColor={selectedAlbum === album.id ? 'brand.500' : 'gray.200'}
                        cursor="pointer"
                        onClick={() => setSelectedAlbum(album.id)}
                        _hover={{ borderColor: 'brand.300' }}
                      >
                        <HStack>
                          <Radio value={album.id} colorScheme="pink" />
                          {album.cover_image && (
                            <Image
                              src={album.cover_image}
                              alt={album.name}
                              boxSize="40px"
                              objectFit="cover"
                              borderRadius="md"
                            />
                          )}
                          <Box flex={1}>
                            <Text fontWeight="medium">{album.name}</Text>
                            <Text fontSize="sm" color="gray.500">
                              {album.art_count || 0} artes
                            </Text>
                          </Box>
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
                </RadioGroup>
              )}

              {albums.length > 0 && !isCreatingNew && (
                <Divider />
              )}

              {isCreatingNew ? (
                <Box>
                  <Input
                    placeholder="Nome do novo álbum"
                    value={newAlbumName}
                    onChange={(e) => setNewAlbumName(e.target.value)}
                    autoFocus
                  />
                  <Button
                    variant="link"
                    size="sm"
                    mt={2}
                    onClick={() => {
                      setIsCreatingNew(false)
                      setNewAlbumName('')
                    }}
                  >
                    Cancelar e selecionar existente
                  </Button>
                </Box>
              ) : (
                <Button
                  leftIcon={<AddIcon />}
                  variant="outline"
                  onClick={() => setIsCreatingNew(true)}
                  colorScheme="pink"
                >
                  Criar novo álbum
                </Button>
              )}
            </VStack>
          )}
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            isLoading={loading}
            isDisabled={!selectedAlbum && !(isCreatingNew && newAlbumName.trim())}
          >
            Adicionar
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default AddToAlbumModal
