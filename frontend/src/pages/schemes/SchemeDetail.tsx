import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../services/api'

interface Scheme {
  id: string
  name: string
  location: string
  priceRange: string
  status: string
  description: string
  images: string[]
  availableUnits: Array<{
    id: string
    unitNumber: string
    type: string
    area: number
    price: number
    status: string
  }>
}

const SchemeDetail = () => {
  const { id } = useParams()
  const [scheme, setScheme] = useState<Scheme | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchSchemeDetail(id)
    }
  }, [id])

  const fetchSchemeDetail = async (schemeId: string) => {
    try {
      const response = await api.get(`/schemes/${schemeId}`)
      setScheme(response.data)
    } catch (error) {
      console.error('Failed to fetch scheme detail:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  if (!scheme) {
    return <div className="text-center py-12">Scheme not found</div>
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{scheme.name}</h1>
        <p className="text-gray-600 mt-2">📍 {scheme.location}</p>
      </div>

      {scheme.images && scheme.images.length > 0 && (
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scheme.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${scheme.name} - Image ${index + 1}`}
                className="w-full h-64 object-cover rounded-lg"
              />
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Description</h2>
        <p className="text-gray-700">{scheme.description}</p>
        <div className="mt-4 flex gap-4">
          <span className="text-primary font-medium">{scheme.priceRange}</span>
          <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
            scheme.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {scheme.status}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Available Units</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Area</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {scheme.availableUnits.map((unit) => (
                <tr key={unit.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {unit.unitNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{unit.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{unit.area} sqft</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{unit.price.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      unit.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {unit.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default SchemeDetail

