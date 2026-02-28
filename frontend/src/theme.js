import { extendTheme } from '@chakra-ui/react'

const theme = extendTheme({
  fonts: {
    heading: `'Playfair Display', serif`,
    body: `'Inter', sans-serif`,
  },
  colors: {
    brand: {
      50: '#fdf2f8',
      100: '#fce7f3',
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843',
    },
    pinterest: {
      red: '#E60023',
      darkRed: '#ad081b',
    }
  },
  styles: {
    global: {
      body: {
        bg: '#fafafa',
        color: 'gray.800',
      },
    },
  },
  components: {
    Button: {
      variants: {
        primary: {
          bg: 'brand.500',
          color: 'white',
          _hover: {
            bg: 'brand.600',
          },
        },
        pinterest: {
          bg: 'pinterest.red',
          color: 'white',
          _hover: {
            bg: 'pinterest.darkRed',
          },
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: 'xl',
          overflow: 'hidden',
          boxShadow: 'sm',
          transition: 'all 0.2s',
          _hover: {
            boxShadow: 'lg',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
  },
})

export default theme
