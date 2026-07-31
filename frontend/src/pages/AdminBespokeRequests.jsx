import { useState, useEffect } from 'react'
import { apiFetch } from '../utils/api'

const statusOptions = ['new', 'in-review', 'quoted', 'accepted', 'declined']

const statusColors = {
  new: 'text-burgundy',
  'in-review': 'text-charcoal-text',
  quoted: 'text-charcoal-text',
  accepted: 'text-green-700',
  declined: 'text-charcoal-text/40',
}

export default function AdminBespokeRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expandedId, setExpandedId] = useState(null)

  const loadRequests = () => {
    setLoading(true)
    apiFetch('/bespoke-requests')
      .then((data) => {
        setRequests(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadRequests()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      await apiFetch(`/bespoke-requests/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      })
      loadRequests()
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return (
      <main className="flex-1 bg-ivory px-8 py-12">
        <p className="font-sans text-charcoal-text">Loading requests...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="flex-1 bg-ivory px-8 py-12">
        <p className="font-sans text-burgundy">{error}</p>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-ivory px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-3xl text-charcoal-text mb-8">Bespoke Requests</h1>

        {requests.length === 0 ? (
          <p className="font-sans text-charcoal-text/60">No requests yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {requests.map((request) => {
              const isExpanded = expandedId === request.id
              const m = request.measurements || {}

              return (
                <div key={request.id} className="border border-charcoal-text/10">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : request.id)}
                    className="w-full flex justify-between items-center p-4 text-left"
                  >
                    <div>
                      <p className="font-serif text-charcoal-text">{request.customerName}</p>
                      <p className="font-sans text-sm text-charcoal-text/60">
                        {request.occasion} · {request.budgetRange}
                      </p>
                    </div>
                    <span className={`font-sans text-xs uppercase tracking-wide ${statusColors[request.status]}`}>
                      {request.status}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="p-4 pt-0 flex flex-col gap-3 border-t border-charcoal-text/10">
                      <p className="font-sans text-sm text-charcoal-text">
                        <span className="text-charcoal-text/60">Contact:</span> {request.contact}
                      </p>
                      <p className="font-sans text-sm text-charcoal-text">
                        <span className="text-charcoal-text/60">Fabric preference:</span>{' '}
                        {request.fabricPreference || 'None specified'}
                      </p>
                      <p className="font-sans text-sm text-charcoal-text">
                        <span className="text-charcoal-text/60">Measurements:</span> Bust {m.bust || '—'},
                        Waist {m.waist || '—'}, Hip {m.hip || '—'}, Height {m.height || '—'} (cm)
                      </p>
                      <p className="font-sans text-sm text-charcoal-text/60">
                        Submitted {new Date(request.createdAt).toLocaleDateString()}
                      </p>

                      <div className="flex items-center gap-3 mt-2">
                        <label className="font-sans text-sm text-charcoal-text/70">Status:</label>
                        <select
                          value={request.status}
                          onChange={(e) => updateStatus(request.id, e.target.value)}
                          className="border border-charcoal-text/20 px-3 py-1 font-sans text-sm bg-ivory"
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}