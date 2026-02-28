import { useState, useCallback } from 'react'
import {
  Box,
  VStack,
  HStack,
  Text,
  Icon,
  Image,
  useToast,
  Progress,
  IconButton,
} from '@chakra-ui/react'
import { CloseIcon } from '@chakra-ui/icons'
import { FaCloudUploadAlt, FaImage } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'

const MotionBox = motion(Box)

function ImageUploader({ onImageSelect, preview, onRemove }) {
  const [isDragging, setIsDragging] = useState(false)
  const toast = useToast()

  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDragIn = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragOut = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const files = e.dataTransfer?.files
    if (files && files.length > 0) {
      validateAndSelectFile(files[0])
    }
  }, [])

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      validateAndSelectFile(file)
    }
  }

  const validateAndSelectFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
    
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: 'Formato inválido',
        description: 'Use apenas imagens JPG, PNG, GIF ou WebP',
        status: 'error',
        duration: 3000,
      })
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: 'Arquivo muito grande',
        description: 'O tamanho máximo é 10MB',
        status: 'error',
        duration: 3000,
      })
      return
    }

    onImageSelect(file)
  }

  if (preview) {
    return (
      <Box position="relative" borderRadius="xl" overflow="hidden">
        <Image
          src={preview}
          alt="Preview"
          maxH="400px"
          w="100%"
          objectFit="contain"
          bg="gray.100"
        />
        <IconButton
          aria-label="Remover imagem"
          icon={<CloseIcon />}
          position="absolute"
          top={2}
          right={2}
          size="sm"
          colorScheme="red"
          borderRadius="full"
          onClick={onRemove}
        />
      </Box>
    )
  }

  return (
    <Box
      position="relative"
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        onChange={handleFileSelect}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          opacity: 0,
          cursor: 'pointer',
          zIndex: 2,
        }}
      />
      
      <AnimatePresence>
        <MotionBox
          initial={{ scale: 1 }}
          animate={{ scale: isDragging ? 1.02 : 1 }}
          border="2px dashed"
          borderColor={isDragging ? 'brand.500' : 'gray.300'}
          borderRadius="xl"
          p={10}
          bg={isDragging ? 'brand.50' : 'gray.50'}
          transition="all 0.2s"
          _hover={{ borderColor: 'brand.400', bg: 'brand.50' }}
        >
          <VStack spacing={4} textAlign="center">
            <Icon
              as={isDragging ? FaImage : FaCloudUploadAlt}
              boxSize={12}
              color={isDragging ? 'brand.500' : 'gray.400'}
            />
            <VStack spacing={1}>
              <Text fontWeight="medium" color="gray.700">
                {isDragging ? 'Solte a imagem aqui' : 'Arraste uma imagem ou clique para selecionar'}
              </Text>
              <Text fontSize="sm" color="gray.500">
                JPG, PNG, GIF ou WebP até 10MB
              </Text>
            </VStack>
          </VStack>
        </MotionBox>
      </AnimatePresence>
    </Box>
  )
}

export default ImageUploader
