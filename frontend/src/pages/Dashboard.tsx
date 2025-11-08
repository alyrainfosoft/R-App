import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

interface DashboardStats {
  totalLeads: number
  totalHoldings: number
  totalCommission: number
  recentLeads: Array<{
    id: string
    clientName: string
    status: string
    budget: number
    propertyInterest: string
    createdAt: string
  }>
  recentSchemes: Array<{
    id: string
    name: string
    location: string
    priceRange: string
    status: string
  }>
  recentPlots: Array<{
    id: string
    plotNumber: string
    location: string
    price: number
    availability: string
  }>
  recentHoldings: Array<{
    id: string
    propertyName: string
    clientName: string
    status: string
    expectedCommission: number
  }>
  recentCollateral: Array<{
    id: string
    title: string
    type: string
    url: string
  }>
  recentPayments: Array<{
    id: string
    amount: number
    status: string
    propertyName: string
    paymentDate?: string
  }>
  profileSummary: {
    name: string
    agencyName: string
    reraNumber: string
  }
}

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/dashboard')
      setStats(response.data)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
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
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                <span className="text-2xl">👥</span>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Leads</dt>
                  <dd className="text-lg font-semibold text-gray-900">{stats?.totalLeads || 0}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                <span className="text-2xl">📋</span>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Property Holdings</dt>
                  <dd className="text-lg font-semibold text-gray-900">{stats?.totalHoldings || 0}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-500 rounded-md p-3">
                <span className="text-2xl">💰</span>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Commission</dt>
                  <dd className="text-lg font-semibold text-gray-900">
                    ₹{stats?.totalCommission?.toLocaleString() || 0}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Navigation</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/schemes"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-primary"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-primary rounded-md p-3 text-white text-2xl">
                🏢
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Schemes</h3>
                <p className="text-sm text-gray-500">View all projects</p>
              </div>
            </div>
          </Link>

          <Link
            to="/plots"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-green-500"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-500 rounded-md p-3 text-white text-2xl">
                📍
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Plots</h3>
                <p className="text-sm text-gray-500">Inventory & plots</p>
              </div>
            </div>
          </Link>

          <Link
            to="/leads"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-blue-500"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3 text-white text-2xl">
                👥
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Leads</h3>
                <p className="text-sm text-gray-500">Manage leads</p>
              </div>
            </div>
          </Link>

          <Link
            to="/holdings"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-purple-500"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-500 rounded-md p-3 text-white text-2xl">
                📋
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Holdings</h3>
                <p className="text-sm text-gray-500">Property holdings</p>
              </div>
            </div>
          </Link>

          <Link
            to="/collateral"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-indigo-500"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3 text-white text-2xl">
                📁
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Collateral</h3>
                <p className="text-sm text-gray-500">Marketing materials</p>
              </div>
            </div>
          </Link>

          <Link
            to="/commission"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-yellow-500"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-500 rounded-md p-3 text-white text-2xl">
                💰
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Commission</h3>
                <p className="text-sm text-gray-500">Earnings & payments</p>
              </div>
            </div>
          </Link>

          <Link
            to="/profile"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-gray-500"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-gray-500 rounded-md p-3 text-white text-2xl">
                👤
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Profile</h3>
                <p className="text-sm text-gray-500">Channel partner info</p>
              </div>
            </div>
          </Link>

          <Link
            to="/leads/add"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-teal-500"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-teal-500 rounded-md p-3 text-white text-2xl">
                ➕
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Add Lead</h3>
                <p className="text-sm text-gray-500">Create new lead</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Schemes</h3>
              <Link to="/schemes" className="text-sm text-primary hover:text-blue-700">View All</Link>
            </div>
            <div className="space-y-3">
              {stats?.recentSchemes?.length ? (
                stats.recentSchemes.slice(0, 5).map((scheme) => (
                  <Link
                    key={scheme.id}
                    to={`/schemes/${scheme.id}`}
                    className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{scheme.name}</p>
                        <p className="text-xs text-gray-500">{scheme.location}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        scheme.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {scheme.status}
                      </span>
                    </div>
                    <p className="text-xs text-primary mt-1">{scheme.priceRange}</p>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">No schemes found</p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Plots</h3>
              <Link to="/plots" className="text-sm text-primary hover:text-blue-700">View All</Link>
            </div>
            <div className="space-y-3">
              {stats?.recentPlots?.length ? (
                stats.recentPlots.slice(0, 5).map((plot) => (
                  <div
                    key={plot.id}
                    className="p-3 border border-gray-200 rounded-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Plot {plot.plotNumber}</p>
                        <p className="text-xs text-gray-500">{plot.location}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        plot.availability === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {plot.availability}
                      </span>
                    </div>
                    <p className="text-xs text-primary mt-1">₹{plot.price.toLocaleString()}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">No plots found</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Holdings</h3>
              <Link to="/holdings" className="text-sm text-primary hover:text-blue-700">View All</Link>
            </div>
            <div className="space-y-3">
              {stats?.recentHoldings?.length ? (
                stats.recentHoldings.slice(0, 5).map((holding) => (
                  <div
                    key={holding.id}
                    className="p-3 border border-gray-200 rounded-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{holding.propertyName}</p>
                        <p className="text-xs text-gray-500">Client: {holding.clientName}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        holding.status === 'negotiation' ? 'bg-yellow-100 text-yellow-800' :
                        holding.status === 'referred' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {holding.status}
                      </span>
                    </div>
                    <p className="text-xs text-primary mt-1">Expected: ₹{holding.expectedCommission.toLocaleString()}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">No holdings found</p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Commission Payments</h3>
              <Link to="/commission" className="text-sm text-primary hover:text-blue-700">View All</Link>
            </div>
            <div className="space-y-3">
              {stats?.recentPayments?.length ? (
                stats.recentPayments.slice(0, 5).map((payment) => (
                  <div
                    key={payment.id}
                    className="p-3 border border-gray-200 rounded-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{payment.propertyName}</p>
                        <p className="text-xs text-gray-500">
                          {payment.paymentDate ? new Date(payment.paymentDate).toLocaleDateString() : 'Pending'}
                        </p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        payment.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {payment.status}
                      </span>
                    </div>
                    <p className="text-xs text-primary mt-1">₹{payment.amount.toLocaleString()}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">No payments found</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Collateral</h3>
              <Link to="/collateral" className="text-sm text-primary hover:text-blue-700">View All</Link>
            </div>
            <div className="space-y-3">
              {stats?.recentCollateral?.length ? (
                stats.recentCollateral.slice(0, 5).map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.title}</p>
                        <p className="text-xs text-gray-500 capitalize">{item.type}</p>
                      </div>
                      <span className="text-xs text-primary">View →</span>
                    </div>
                  </a>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">No collateral found</p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Profile Summary</h3>
              <Link to="/profile" className="text-sm text-primary hover:text-blue-700">Edit</Link>
            </div>
            {stats?.profileSummary ? (
              <div className="space-y-3">
                <div className="p-3 border border-gray-200 rounded-lg">
                  <p className="text-xs text-gray-500">Name</p>
                  <p className="text-sm font-medium text-gray-900">{stats.profileSummary.name}</p>
                </div>
                <div className="p-3 border border-gray-200 rounded-lg">
                  <p className="text-xs text-gray-500">Agency</p>
                  <p className="text-sm font-medium text-gray-900">{stats.profileSummary.agencyName}</p>
                </div>
                <div className="p-3 border border-gray-200 rounded-lg">
                  <p className="text-xs text-gray-500">RERA Number</p>
                  <p className="text-sm font-medium text-gray-900">{stats.profileSummary.reraNumber}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No profile data</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Recently Added Leads</h3>
            <Link to="/leads" className="text-sm text-primary hover:text-blue-700">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Budget
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Property Interest
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stats?.recentLeads?.length ? (
                  stats.recentLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {lead.clientName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ₹{lead.budget.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {lead.propertyInterest}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                      No leads found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

