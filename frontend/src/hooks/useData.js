import { useState, useEffect, useCallback } from 'react'
import { artsApi, albumsApi } from '../services/api'

// Hook para gerenciar artes
export function useArts(initialParams = {}) {
  const [arts, setArts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchArts = useCallback(async (params = initialParams) => {
    try {
      setLoading(true)
      const response = await artsApi.getAll(params)
      setArts(response.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchArts()
  }, [fetchArts])

  return { arts, loading, error, refetch: fetchArts }
}

// Hook para uma arte específica
export function useArt(id) {
  const [art, setArt] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArt = async () => {
      if (!id) return
      try {
        setLoading(true)
        const response = await artsApi.getById(id)
        setArt(response.data)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchArt()
  }, [id])

  return { art, loading, error }
}

// Hook para gerenciar álbuns
export function useAlbums() {
  const [albums, setAlbums] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAlbums = useCallback(async () => {
    try {
      setLoading(true)
      const response = await albumsApi.getAll()
      setAlbums(response.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAlbums()
  }, [fetchAlbums])

  return { albums, loading, error, refetch: fetchAlbums }
}

// Hook para um álbum específico
export function useAlbum(id) {
  const [album, setAlbum] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAlbum = useCallback(async () => {
    if (!id) return
    try {
      setLoading(true)
      const response = await albumsApi.getById(id)
      setAlbum(response.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchAlbum()
  }, [fetchAlbum])

  return { album, loading, error, refetch: fetchAlbum }
}
