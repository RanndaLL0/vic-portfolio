import { useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box,
  Container,
  Heading,
  Text,
  HStack,
  VStack,
  Image,
  Tag,
  Button,
  IconButton,
  useDisclosure,
  useToast,
  Spinner,
  Center,
  Flex,
  Divider,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
} from '@chakra-ui/react'
import { ArrowBackIcon, DeleteIcon, EditIcon, DownloadIcon } from '@chakra-ui/icons'
import { FaCalendar } from 'react-icons/fa'
import { useArt } from '../hooks/useData'
import { artsApi } from '../services/api'

function ArtDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { art, loading, error } = useArt(id)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const cancelRef = useRef()
  const toast = useToast()

  const handleDelete = async () => {
    try {
      await artsApi.delete(id)
      toast({
        title: 'Arte excluída!',
        status: 'success',
        duration: 3000,
      })
      navigate('/')
    } catch (error) {
      toast({
        title: 'Erro ao excluir',
        status: 'error',
        duration: 3000,
      })
    }
  }

  const handleDownload = () => {
    if (art?.image_url) {
      const link = document.createElement('a')
      link.href = art.image_url
      link.download = `${art.title || 'arte'}.jpg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <Center h="60vh">
        <Spinner size="xl" color="brand.500" thickness="4px" />
      </Center>
    )
  }

  if (error || !art) {
    return (
      <Center h="60vh">
        <VStack>
          <Text color="red.500">Arte não encontrada</Text>
          <Button onClick={() => navigate('/')}>Voltar à galeria</Button>
        </VStack>
      </Center>
    )
  }

  return (
    <Box bg="gray.50" minH="calc(100vh - 80px)">
      <Container maxW="container.xl" py={8}>
        {/* Back Button */}
        <Button
          leftIcon={<ArrowBackIcon />}
          variant="ghost"
          mb={6}
          onClick={() => navigate(-1)}
        >
          Voltar
        </Button>

        <Flex
          direction={{ base: 'column', lg: 'row' }}
          gap={8}
          bg="white"
          borderRadius="2xl"
          overflow="hidden"
          boxShadow="lg"
        >
          {/* Image */}
          <Box flex={1} bg="gray.900" minH="400px">
            <Image
              src={art.image_url}
              alt={art.title}
              w="100%"
              h="100%"
              maxH="80vh"
              objectFit="contain"
            />
          </Box>

          {/* Info Panel */}
          <Box w={{ base: '100%', lg: '400px' }} p={8}>
            <VStack align="stretch" spacing={6}>
              {/* Title */}
              <Heading
                as="h1"
                size="xl"
                fontFamily="heading"
              >
                {art.title}
              </Heading>

              {/* Description */}
              {art.description && (
                <Text color="gray.600" fontSize="lg">
                  {art.description}
                </Text>
              )}

              {/* Tags */}
              {art.tags && art.tags.length > 0 && (
                <HStack spacing={2} flexWrap="wrap">
                  {art.tags.map((tag, index) => (
                    <Tag key={index} colorScheme="pink" borderRadius="full">
                      {tag}
                    </Tag>
                  ))}
                </HStack>
              )}

              <Divider />

              {/* Date */}
              <HStack color="gray.500">
                <FaCalendar />
                <Text>Adicionada em {formatDate(art.created_at)}</Text>
              </HStack>

              <Divider />

              {/* Actions */}
              <VStack spacing={3}>
                <Button
                  leftIcon={<DownloadIcon />}
                  w="full"
                  variant="outline"
                  colorScheme="gray"
                  onClick={handleDownload}
                >
                  Download
                </Button>
                
                <HStack w="full" spacing={3}>
                  <Button
                    leftIcon={<EditIcon />}
                    flex={1}
                    variant="outline"
                    colorScheme="blue"
                  >
                    Editar
                  </Button>
                  <IconButton
                    aria-label="Excluir"
                    icon={<DeleteIcon />}
                    colorScheme="red"
                    variant="outline"
                    onClick={onOpen}
                  />
                </HStack>
              </VStack>
            </VStack>
          </Box>
        </Flex>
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
              Excluir Arte
            </AlertDialogHeader>
            <AlertDialogBody>
              Tem certeza que deseja excluir "{art.title}"? 
              Esta ação não pode ser desfeita.
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose}>
                Cancelar
              </Button>
              <Button colorScheme="red" onClick={handleDelete} ml={3}>
                Excluir
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  )
}

export default ArtDetail
