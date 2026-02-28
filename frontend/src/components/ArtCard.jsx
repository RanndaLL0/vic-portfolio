import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Image,
  Text,
  IconButton,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  Flex,
  Tag,
  HStack,
  Tooltip,
} from '@chakra-ui/react'
import { ViewIcon, AddIcon, ExternalLinkIcon } from '@chakra-ui/icons'
import { FaHeart } from 'react-icons/fa'
import { motion } from 'framer-motion'
import AddToAlbumModal from './AddToAlbumModal'

const MotionBox = motion(Box)

function ArtCard({ art, onAddToAlbum }) {
  const [isHovered, setIsHovered] = useState(false)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isAlbumOpen, onOpen: onAlbumOpen, onClose: onAlbumClose } = useDisclosure()

  return (
    <>
      <MotionBox
        position="relative"
        borderRadius="xl"
        overflow="hidden"
        bg="white"
        boxShadow="sm"
        mb={4}
        cursor="pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        {/* Image */}
        <Image
          src={art.image_url}
          alt={art.title}
          w="100%"
          objectFit="cover"
          loading="lazy"
          fallbackSrc="https://via.placeholder.com/300x400?text=Carregando..."
        />

        {/* Overlay on Hover */}
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          bg="blackAlpha.600"
          opacity={isHovered ? 1 : 0}
          transition="opacity 0.3s"
          display="flex"
          flexDirection="column"
          justifyContent="space-between"
          p={3}
        >
          {/* Top Actions */}
          <Flex justify="flex-end" gap={2}>
            <Tooltip label="Adicionar ao álbum">
              <IconButton
                aria-label="Adicionar ao álbum"
                icon={<AddIcon />}
                size="sm"
                colorScheme="pink"
                borderRadius="full"
                onClick={(e) => {
                  e.stopPropagation()
                  onAlbumOpen()
                }}
              />
            </Tooltip>
            <Tooltip label="Ver detalhes">
              <IconButton
                as={RouterLink}
                to={`/art/${art.id}`}
                aria-label="Ver detalhes"
                icon={<ExternalLinkIcon />}
                size="sm"
                colorScheme="gray"
                borderRadius="full"
                onClick={(e) => e.stopPropagation()}
              />
            </Tooltip>
          </Flex>

          {/* Bottom Info */}
          <Box color="white" onClick={onOpen}>
            <Text fontWeight="bold" fontSize="md" noOfLines={1}>
              {art.title}
            </Text>
            {art.tags && art.tags.length > 0 && (
              <HStack mt={1} spacing={1} flexWrap="wrap">
                {art.tags.slice(0, 3).map((tag, index) => (
                  <Tag key={index} size="sm" colorScheme="pink" variant="subtle">
                    {tag}
                  </Tag>
                ))}
              </HStack>
            )}
          </Box>
        </Box>

        {/* Quick View Button - Always Visible */}
        <IconButton
          aria-label="Visualizar"
          icon={<ViewIcon />}
          position="absolute"
          bottom={3}
          right={3}
          size="sm"
          colorScheme="blackAlpha"
          borderRadius="full"
          opacity={isHovered ? 1 : 0}
          transition="opacity 0.3s"
          onClick={onOpen}
        />
      </MotionBox>

      {/* Quick View Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="4xl" isCentered>
        <ModalOverlay bg="blackAlpha.800" />
        <ModalContent bg="transparent" boxShadow="none" maxW="90vw">
          <ModalBody p={0}>
            <Flex
              direction={{ base: 'column', md: 'row' }}
              bg="white"
              borderRadius="xl"
              overflow="hidden"
            >
              <Box flex={1} maxH="80vh">
                <Image
                  src={art.image_url}
                  alt={art.title}
                  w="100%"
                  h="100%"
                  objectFit="contain"
                  bg="gray.900"
                />
              </Box>
              <Box p={6} w={{ base: '100%', md: '300px' }} bg="white">
                <Text fontSize="2xl" fontWeight="bold" fontFamily="heading" mb={2}>
                  {art.title}
                </Text>
                {art.description && (
                  <Text color="gray.600" mb={4}>
                    {art.description}
                  </Text>
                )}
                {art.tags && art.tags.length > 0 && (
                  <HStack spacing={2} flexWrap="wrap">
                    {art.tags.map((tag, index) => (
                      <Tag key={index} colorScheme="pink">
                        {tag}
                      </Tag>
                    ))}
                  </HStack>
                )}
              </Box>
            </Flex>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Add to Album Modal */}
      <AddToAlbumModal 
        isOpen={isAlbumOpen} 
        onClose={onAlbumClose} 
        artId={art.id} 
      />
    </>
  )
}

export default ArtCard
