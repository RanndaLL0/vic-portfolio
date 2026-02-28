import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Image,
  Text,
  Flex,
  Badge,
  AspectRatio,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FaImages } from 'react-icons/fa'

const MotionBox = motion(Box)

function AlbumCard({ album }) {
  return (
    <MotionBox
      as={RouterLink}
      to={`/albums/${album.id}`}
      position="relative"
      borderRadius="xl"
      overflow="hidden"
      bg="white"
      boxShadow="md"
      cursor="pointer"
      display="block"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
    >
      {/* Cover Image */}
      <AspectRatio ratio={1}>
        {album.cover_image ? (
          <Image
            src={album.cover_image}
            alt={album.name}
            objectFit="cover"
            fallbackSrc="https://via.placeholder.com/300x300?text=Álbum"
          />
        ) : (
          <Flex
            bg="gray.200"
            align="center"
            justify="center"
            color="gray.400"
            fontSize="4xl"
          >
            <FaImages />
          </Flex>
        )}
      </AspectRatio>

      {/* Info Overlay */}
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        bg="linear-gradient(transparent, rgba(0,0,0,0.8))"
        p={4}
        pt={8}
        color="white"
      >
        <Text fontWeight="bold" fontSize="lg" noOfLines={1}>
          {album.name}
        </Text>
        <Flex align="center" gap={2} mt={1}>
          <Badge colorScheme="pink" borderRadius="full" px={2}>
            {album.art_count || 0} artes
          </Badge>
        </Flex>
      </Box>
    </MotionBox>
  )
}

export default AlbumCard
