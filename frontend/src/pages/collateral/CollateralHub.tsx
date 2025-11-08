import { useEffect, useState } from 'react'
import api from '../../services/api'

interface Collateral {
  id: string
  title: string
  type: string
  url: string
  thumbnailUrl?: string
  createdAt: string
}

const CollateralHub = () => {
  const [collaterals, setCollaterals] = useState<Collateral[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchCollaterals()
  }, [])

  const fetchCollaterals = async () => {
    try {
      const response = await api.get('/collateral')
      setCollaterals(response.data)
    } catch (error) {
      console.error('Failed to fetch collateral:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredCollaterals = filter === 'all' 
    ? collaterals 
    : collaterals.filter(c => c.type === filter)

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Collateral Hub</h1>
      </div>

      <div className="mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-md ${
              filter === 'all' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('brochure')}
            className={`px-4 py-2 rounded-md ${
              filter === 'brochure' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Brochures
          </button>
          <button
            onClick={() => setFilter('flyer')}
            className={`px-4 py-2 rounded-md ${
              filter === 'flyer' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Flyers
          </button>
          <button
            onClick={() => setFilter('image')}
            className={`px-4 py-2 rounded-md ${
              filter === 'image' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Images
          </button>
          <button
            onClick={() => setFilter('video')}
            className={`px-4 py-2 rounded-md ${
              filter === 'video' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Videos
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCollaterals.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            {item.thumbnailUrl && (
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 mb-4 capitalize">{item.type}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700"
              >
                View
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CollateralHub

