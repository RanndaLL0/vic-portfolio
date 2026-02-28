import { Link as RouterLink, useLocation } from 'react-router-dom'
import {
  Box,
  Flex,
  HStack,
  Link,
  IconButton,
  Button,
  useDisclosure,
  Container,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  VStack,
  Text,
  InputGroup,
  InputLeftElement,
  Input,
} from '@chakra-ui/react'
import { HamburgerIcon, SearchIcon, AddIcon } from '@chakra-ui/icons'
import { FaPalette } from 'react-icons/fa'

const navLinks = [
  { name: 'Galeria', path: '/' },
  { name: 'Álbuns', path: '/albums' },
  { name: 'Admin', path: '/admin' },
]

function Navbar() {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const location = useLocation()

  return (
    <Box
      as="nav"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={1000}
      bg="white"
      boxShadow="sm"
      h="70px"
    >
      <Container maxW="container.xl" h="full">
        <Flex h="full" alignItems="center" justifyContent="space-between">
          {/* Logo */}
          <Link
            as={RouterLink}
            to="/"
            display="flex"
            alignItems="center"
            gap={2}
            _hover={{ textDecoration: 'none' }}
          >
            <Box color="brand.500" fontSize="2xl">
              <FaPalette />
            </Box>
            <Text
              fontSize="xl"
              fontWeight="bold"
              fontFamily="heading"
              bgGradient="linear(to-r, brand.500, brand.700)"
              bgClip="text"
            >
              Portfólio Arte
            </Text>
          </Link>

          {/* Search Bar - Desktop */}
          <InputGroup maxW="400px" display={{ base: 'none', md: 'flex' }}>
            <InputLeftElement pointerEvents="none">
              <SearchIcon color="gray.400" />
            </InputLeftElement>
            <Input
              type="text"
              placeholder="Buscar artes..."
              bg="gray.100"
              border="none"
              borderRadius="full"
              _focus={{
                bg: 'white',
                boxShadow: 'outline',
              }}
            />
          </InputGroup>

          {/* Desktop Navigation */}
          <HStack spacing={4} display={{ base: 'none', md: 'flex' }}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                as={RouterLink}
                to={link.path}
                px={3}
                py={2}
                rounded="full"
                fontWeight="medium"
                color={location.pathname === link.path ? 'brand.500' : 'gray.600'}
                bg={location.pathname === link.path ? 'brand.50' : 'transparent'}
                _hover={{
                  textDecoration: 'none',
                  bg: 'gray.100',
                }}
                transition="all 0.2s"
              >
                {link.name}
              </Link>
            ))}
            <Button
              as={RouterLink}
              to="/upload"
              leftIcon={<AddIcon />}
              variant="primary"
              size="sm"
              borderRadius="full"
            >
              Nova Arte
            </Button>
          </HStack>

          {/* Mobile Menu Button */}
          <IconButton
            display={{ base: 'flex', md: 'none' }}
            aria-label="Abrir menu"
            icon={<HamburgerIcon />}
            variant="ghost"
            onClick={onOpen}
          />
        </Flex>
      </Container>

      {/* Mobile Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader borderBottomWidth="1px">Menu</DrawerHeader>
          <DrawerBody>
            <VStack spacing={4} align="stretch" mt={4}>
              <InputGroup>
                <InputLeftElement pointerEvents="none">
                  <SearchIcon color="gray.400" />
                </InputLeftElement>
                <Input
                  type="text"
                  placeholder="Buscar artes..."
                  bg="gray.100"
                  border="none"
                  borderRadius="full"
                />
              </InputGroup>

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  as={RouterLink}
                  to={link.path}
                  p={3}
                  rounded="lg"
                  fontWeight="medium"
                  color={location.pathname === link.path ? 'brand.500' : 'gray.600'}
                  bg={location.pathname === link.path ? 'brand.50' : 'transparent'}
                  _hover={{
                    textDecoration: 'none',
                    bg: 'gray.100',
                  }}
                  onClick={onClose}
                >
                  {link.name}
                </Link>
              ))}

              <Button
                as={RouterLink}
                to="/upload"
                leftIcon={<AddIcon />}
                variant="primary"
                borderRadius="full"
                onClick={onClose}
              >
                Nova Arte
              </Button>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  )
}

export default Navbar
