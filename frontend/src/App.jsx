import { Routes, Route } from 'react-router-dom'
import { Box } from '@chakra-ui/react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Albums from './pages/Albums'
import AlbumDetail from './pages/AlbumDetail'
import ArtDetail from './pages/ArtDetail'
import Upload from './pages/Upload'
import Admin from './pages/Admin'

function App() {
  return (
    <Box minH="100vh" bg="gray.50">
      <Navbar />
      <Box as="main" pt="80px">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/albums/:id" element={<AlbumDetail />} />
          <Route path="/art/:id" element={<ArtDetail />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Box>
    </Box>
  )
}

export default App
