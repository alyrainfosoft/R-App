import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

interface Scheme {
  id: string
  name: string
  location: string
  priceRange: string
  status: string
  imageUrl?: string
}

const SchemesList = () => {
  const [schemes, setSchemes] = useState<Scheme[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSchemes()
  }, [])

  const fetchSchemes = async () => {
    try {
      const response = await api.get('/schemes')
      setSchemes(response.data)
    } catch (error) {
      console.error('Failed to fetch schemes:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Schemes / Projects</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {schemes.map((scheme) => (
          <Link
            key={scheme.id}
            to={`/schemes/${scheme.id}`}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            {scheme.imageUrl && (
              <img
                src={scheme.imageUrl}
                alt={scheme.name}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{scheme.name}</h3>
              <p className="text-gray-600 mb-2">📍 {scheme.location}</p>
              <p className="text-primary font-medium mb-2">{scheme.priceRange}</p>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                scheme.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {scheme.status}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default SchemesList

