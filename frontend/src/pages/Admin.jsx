import { useState, useRef } from 'react'
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  SimpleGrid,
  Card,
  CardBody,
  Image,
  Button,
  IconButton,
  useToast,
  Spinner,
  Center,
  Badge,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  useDisclosure,
  Stat,
  StatLabel,
  StatNumber,
  StatGroup,
} from '@chakra-ui/react'
import { DeleteIcon, EditIcon } from '@chakra-ui/icons'
import { FaImage, FaFolder, FaPalette } from 'react-icons/fa'
import { useArts, useAlbums } from '../hooks/useData'
import { artsApi, albumsApi } from '../services/api'

function Admin() {
  const { arts, loading: artsLoading, refetch: refetchArts } = useArts()
  const { albums, loading: albumsLoading, refetch: refetchAlbums } = useAlbums()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [deleteTarget, setDeleteTarget] = useState({ type: '', id: '', name: '' })
  const [isDeleting, setIsDeleting] = useState(false)
  const cancelRef = useRef()
  const toast = useToast()

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      if (deleteTarget.type === 'art') {
        await artsApi.delete(deleteTarget.id)
        refetchArts()
      } else {
        await albumsApi.delete(deleteTarget.id)
        refetchAlbums()
      }
      toast({
        title: 'Excluído com sucesso!',
        status: 'success',
        duration: 3000,
      })
    } catch (error) {
      toast({
        title: 'Erro ao excluir',
        status: 'error',
        duration: 3000,
      })
    } finally {
      setIsDeleting(false)
      onClose()
    }
  }

  const openDeleteDialog = (type, id, name) => {
    setDeleteTarget({ type, id, name })
    onOpen()
  }

  return (
    <Box bg="gray.50" minH="calc(100vh - 80px)">
      {/* Header */}
      <Box
        bgGradient="linear(to-br, gray.700, gray.900)"
        color="white"
        py={12}
        mb={8}
      >
        <Container maxW="container.xl">
          <VStack spacing={4} textAlign="center">
            <HStack>
              <FaPalette size={32} />
              <Heading
                as="h1"
                size="2xl"
                fontFamily="heading"
                fontWeight="bold"
              >
                Painel Admin
              </Heading>
            </HStack>
            <Text fontSize="lg" opacity={0.9}>
              Gerencie suas artes e álbuns
            </Text>
          </VStack>
        </Container>
      </Box>

      <Container maxW="container.xl" pb={20}>
        {/* Stats */}
        <StatGroup mb={8}>
          <Card flex={1} mr={4}>
            <CardBody>
              <Stat>
                <StatLabel>Total de Artes</StatLabel>
                <StatNumber color="brand.500">
                  <HStack>
                    <FaImage />
                    <Text>{arts.length}</Text>
                  </HStack>
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card flex={1}>
            <CardBody>
              <Stat>
                <StatLabel>Total de Álbuns</StatLabel>
                <StatNumber color="purple.500">
                  <HStack>
                    <FaFolder />
                    <Text>{albums.length}</Text>
                  </HStack>
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>
        </StatGroup>

        {/* Tabs */}
        <Card borderRadius="xl">
          <CardBody p={0}>
            <Tabs colorScheme="pink" variant="enclosed">
              <TabList px={4} pt={4}>
                <Tab fontWeight="medium">
                  <HStack>
                    <FaImage />
                    <Text>Artes ({arts.length})</Text>
                  </HStack>
                </Tab>
                <Tab fontWeight="medium">
                  <HStack>
                    <FaFolder />
                    <Text>Álbuns ({albums.length})</Text>
                  </HStack>
                </Tab>
              </TabList>

              <TabPanels>
                {/* Arts Tab */}
                <TabPanel>
                  {artsLoading ? (
                    <Center py={10}>
                      <Spinner size="lg" color="brand.500" />
                    </Center>
                  ) : arts.length === 0 ? (
                    <Center py={10}>
                      <Text color="gray.500">Nenhuma arte cadastrada</Text>
                    </Center>
                  ) : (
                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
                      {arts.map((art) => (
                        <Card key={art.id} size="sm">
                          <CardBody>
                            <HStack spacing={4}>
                              <Image
                                src={art.image_url}
                                alt={art.title}
                                boxSize="80px"
                                objectFit="cover"
                                borderRadius="md"
                                fallbackSrc="https://via.placeholder.com/80"
                              />
                              <VStack align="start" flex={1} spacing={1}>
                                <Text fontWeight="bold" noOfLines={1}>
                                  {art.title}
                                </Text>
                                <HStack>
                                  {art.tags?.slice(0, 2).map((tag, i) => (
                                    <Badge key={i} colorScheme="pink" size="sm">
                                      {tag}
                                    </Badge>
                                  ))}
                                </HStack>
                              </VStack>
                              <IconButton
                                aria-label="Excluir"
                                icon={<DeleteIcon />}
                                size="sm"
                                colorScheme="red"
                                variant="ghost"
                                onClick={() => openDeleteDialog('art', art.id, art.title)}
                              />
                            </HStack>
                          </CardBody>
                        </Card>
                      ))}
                    </SimpleGrid>
                  )}
                </TabPanel>

                {/* Albums Tab */}
                <TabPanel>
                  {albumsLoading ? (
                    <Center py={10}>
                      <Spinner size="lg" color="brand.500" />
                    </Center>
                  ) : albums.length === 0 ? (
                    <Center py={10}>
                      <Text color="gray.500">Nenhum álbum cadastrado</Text>
                    </Center>
                  ) : (
                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
                      {albums.map((album) => (
                        <Card key={album.id} size="sm">
                          <CardBody>
                            <HStack spacing={4}>
                              <Image
                                src={album.cover_image}
                                alt={album.name}
                                boxSize="80px"
                                objectFit="cover"
                                borderRadius="md"
                                fallbackSrc="https://via.placeholder.com/80?text=Álbum"
                              />
                              <VStack align="start" flex={1} spacing={1}>
                                <Text fontWeight="bold" noOfLines={1}>
                                  {album.name}
                                </Text>
                                <Badge colorScheme="purple">
                                  {album.art_count || 0} artes
                                </Badge>
                              </VStack>
                              <IconButton
                                aria-label="Excluir"
                                icon={<DeleteIcon />}
                                size="sm"
                                colorScheme="red"
                                variant="ghost"
                                onClick={() => openDeleteDialog('album', album.id, album.name)}
                              />
                            </HStack>
                          </CardBody>
                        </Card>
                      ))}
                    </SimpleGrid>
                  )}
                </TabPanel>
              </TabPanels>
            </Tabs>
          </CardBody>
        </Card>
      </Container>

      {/* Delete Confirmation */}
      <AlertDialog
        isOpen={isOpen}
        leastDestructiveRef={cancelRef}
        onClose={onClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Excluir {deleteTarget.type === 'art' ? 'Arte' : 'Álbum'}
            </AlertDialogHeader>
            <AlertDialogBody>
              Tem certeza que deseja excluir "{deleteTarget.name}"?
              {deleteTarget.type === 'art' 
                ? ' A imagem será removida permanentemente.'
                : ' As artes não serão excluídas, apenas o álbum.'}
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose}>
                Cancelar
              </Button>
              <Button
                colorScheme="red"
                onClick={handleDelete}
                isLoading={isDeleting}
                ml={3}
              >
                Excluir
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  )
}

export default Admin
