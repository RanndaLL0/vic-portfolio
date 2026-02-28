import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box,
  Container,
  Heading,
  Text,
  HStack,
  Button,
  IconButton,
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
  Badge,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
} from '@chakra-ui/react'
import { EditIcon, DeleteIcon, ArrowBackIcon } from '@chakra-ui/icons'
import { useRef } from 'react'
import MasonryGrid from '../components/MasonryGrid'
import { useAlbum } from '../hooks/useData'
import { albumsApi } from '../services/api'

function AlbumDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { album, loading, error, refetch } = useAlbum(id)
  const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure()
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure()
  const [editData, setEditData] = useState({ name: '', description: '' })
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const cancelRef = useRef()
  const toast = useToast()

  const handleOpenEdit = () => {
    setEditData({
      name: album?.name || '',
      description: album?.description || ''
    })
    onEditOpen()
  }

  const handleUpdateAlbum = async () => {
    try {
      setIsUpdating(true)
      await albumsApi.update(id, editData)
      toast({
        title: 'Álbum atualizado!',
        status: 'success',
        duration: 3000,
      })
      onEditClose()
      refetch()
    } catch (error) {
      toast({
        title: 'Erro ao atualizar',
        status: 'error',
        duration: 3000,
      })
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDeleteAlbum = async () => {
    try {
      setIsDeleting(true)
      await albumsApi.delete(id)
      toast({
        title: 'Álbum excluído!',
        status: 'success',
        duration: 3000,
      })
      navigate('/albums')
    } catch (error) {
      toast({
        title: 'Erro ao excluir',
        status: 'error',
        duration: 3000,
      })
    } finally {
      setIsDeleting(false)
    }
  }

  if (loading) {
    return (
      <Center h="60vh">
        <Spinner size="xl" color="brand.500" thickness="4px" />
      </Center>
    )
  }

  if (error || !album) {
    return (
      <Center h="60vh">
        <VStack>
          <Text color="red.500">Álbum não encontrado</Text>
          <Button onClick={() => navigate('/albums')}>Voltar aos álbuns</Button>
        </VStack>
      </Center>
    )
  }

  return (
    <Box>
      {/* Header */}
      <Box
        bgGradient="linear(to-br, purple.500, brand.600)"
        color="white"
        py={12}
        mb={8}
      >
        <Container maxW="container.xl">
          <Button
            leftIcon={<ArrowBackIcon />}
            variant="ghost"
            colorScheme="whiteAlpha"
            mb={4}
            onClick={() => navigate('/albums')}
          >
            Voltar
          </Button>
          
          <HStack justify="space-between" align="start" flexWrap="wrap" gap={4}>
            <VStack align="start" spacing={2}>
              <Heading
                as="h1"
                size="2xl"
                fontFamily="heading"
                fontWeight="bold"
              >
                {album.name}
              </Heading>
              {album.description && (
                <Text fontSize="lg" opacity={0.9} maxW="600px">
                  {album.description}
                </Text>
              )}
              <Badge colorScheme="whiteAlpha" fontSize="md" px={3} py={1} borderRadius="full">
                {album.arts?.length || 0} artes
              </Badge>
            </VStack>

            <HStack>
              <IconButton
                aria-label="Editar álbum"
                icon={<EditIcon />}
                colorScheme="whiteAlpha"
                borderRadius="full"
                onClick={handleOpenEdit}
              />
              <IconButton
                aria-label="Excluir álbum"
                icon={<DeleteIcon />}
                colorScheme="red"
                variant="solid"
                borderRadius="full"
                onClick={onDeleteOpen}
              />
            </HStack>
          </HStack>
        </Container>
      </Box>

      {/* Arts Grid */}
      <Container maxW="container.xl" pb={20}>
        {album.arts && album.arts.length > 0 ? (
          <MasonryGrid arts={album.arts} loading={false} error={null} />
        ) : (
          <Center py={20}>
            <VStack spacing={4}>
              <Text color="gray.500" fontSize="lg">
                Este álbum ainda não tem artes.
              </Text>
              <Text color="gray.400">
                Adicione artes pela galeria principal.
              </Text>
            </VStack>
          </Center>
        )}
      </Container>

      {/* Edit Modal */}
      <Modal isOpen={isEditOpen} onClose={onEditClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Editar Álbum</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Nome</FormLabel>
                <Input
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Descrição</FormLabel>
                <Textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onEditClose}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleUpdateAlbum}
              isLoading={isUpdating}
            >
              Salvar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Delete Confirmation */}
      <AlertDialog
        isOpen={isDeleteOpen}
        leastDestructiveRef={cancelRef}
        onClose={onDeleteClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Excluir Álbum
            </AlertDialogHeader>
            <AlertDialogBody>
              Tem certeza que deseja excluir "{album.name}"? 
              As artes não serão excluídas, apenas removidas do álbum.
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onDeleteClose}>
                Cancelar
              </Button>
              <Button
                colorScheme="red"
                onClick={handleDeleteAlbum}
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

export default AlbumDetail
