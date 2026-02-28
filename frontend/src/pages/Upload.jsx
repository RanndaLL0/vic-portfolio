import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
  useToast,
  Progress,
  Card,
  CardBody,
} from '@chakra-ui/react'
import { CheckIcon } from '@chakra-ui/icons'
import ImageUploader from '../components/ImageUploader'
import { artsApi } from '../services/api'

function Upload() {
  const navigate = useNavigate()
  const toast = useToast()
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleImageSelect = (file) => {
    setImageFile(file)
    const reader = new FileReader()
    reader.onload = (e) => setImagePreview(e.target.result)
    reader.readAsDataURL(file)
  }

  const handleRemoveImage = () => {
    setImageFile(null)
    setImagePreview('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!imageFile) {
      toast({
        title: 'Selecione uma imagem',
        status: 'warning',
        duration: 3000,
      })
      return
    }

    try {
      setIsUploading(true)
      setUploadProgress(0)

      const data = new FormData()
      data.append('image', imageFile)
      data.append('title', formData.title || 'Sem título')
      data.append('description', formData.description)
      data.append('tags', formData.tags)

      // Simular progresso
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90))
      }, 200)

      await artsApi.create(data)
      
      clearInterval(progressInterval)
      setUploadProgress(100)

      toast({
        title: 'Arte publicada!',
        description: 'Sua obra foi adicionada à galeria.',
        status: 'success',
        duration: 3000,
      })

      setTimeout(() => {
        navigate('/')
      }, 1000)
    } catch (error) {
      toast({
        title: 'Erro ao publicar',
        description: error.response?.data?.error || 'Tente novamente',
        status: 'error',
        duration: 3000,
      })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Box bg="gray.50" minH="calc(100vh - 80px)">
      {/* Header */}
      <Box
        bgGradient="linear(to-br, brand.500, orange.500)"
        color="white"
        py={12}
        mb={8}
      >
        <Container maxW="container.md" textAlign="center">
          <Heading
            as="h1"
            size="2xl"
            fontFamily="heading"
            fontWeight="bold"
            mb={4}
          >
            Publicar Nova Arte
          </Heading>
          <Text fontSize="lg" opacity={0.9}>
            Compartilhe sua criatividade com o mundo
          </Text>
        </Container>
      </Box>

      <Container maxW="container.md" pb={20}>
        <Card borderRadius="2xl" boxShadow="lg">
          <CardBody p={8}>
            <form onSubmit={handleSubmit}>
              <VStack spacing={6} align="stretch">
                {/* Image Upload */}
                <FormControl>
                  <FormLabel fontWeight="bold">Imagem da Arte *</FormLabel>
                  <ImageUploader
                    onImageSelect={handleImageSelect}
                    preview={imagePreview}
                    onRemove={handleRemoveImage}
                  />
                </FormControl>

                {/* Title */}
                <FormControl>
                  <FormLabel fontWeight="bold">Título</FormLabel>
                  <Input
                    placeholder="Nome da sua obra"
                    size="lg"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </FormControl>

                {/* Description */}
                <FormControl>
                  <FormLabel fontWeight="bold">Descrição</FormLabel>
                  <Textarea
                    placeholder="Conte a história por trás da sua arte..."
                    size="lg"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </FormControl>

                {/* Tags */}
                <FormControl>
                  <FormLabel fontWeight="bold">Tags</FormLabel>
                  <Input
                    placeholder="Digital, Retrato, Fantasia (separadas por vírgula)"
                    size="lg"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  />
                  <Text fontSize="sm" color="gray.500" mt={1}>
                    Separe as tags por vírgula para facilitar a busca
                  </Text>
                </FormControl>

                {/* Progress */}
                {isUploading && (
                  <Box>
                    <Progress
                      value={uploadProgress}
                      size="sm"
                      colorScheme="pink"
                      borderRadius="full"
                      hasStripe
                      isAnimated
                    />
                    <Text fontSize="sm" color="gray.500" mt={2} textAlign="center">
                      {uploadProgress < 100 ? 'Enviando...' : 'Concluído!'}
                    </Text>
                  </Box>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  borderRadius="full"
                  isLoading={isUploading}
                  loadingText="Publicando..."
                  leftIcon={uploadProgress === 100 ? <CheckIcon /> : undefined}
                >
                  Publicar Arte
                </Button>
              </VStack>
            </form>
          </CardBody>
        </Card>
      </Container>
    </Box>
  )
}

export default Upload
