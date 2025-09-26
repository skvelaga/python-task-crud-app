import { useEffect, useMemo, useState } from 'react'

type Item = {
  id: number
  name: string
  description: string
  created_at: string
  updated_at: string
}

const API_BASE = '/api/items/'

export function App() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const isFormValid = useMemo(() => name.trim().length > 0, [name])

  async function fetchItems() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(API_BASE)
      if (!res.ok) throw new Error(`Failed to fetch (${res.status})`)
      const data: Item[] = await res.json()
      setItems(data)
    } catch (e: any) {
      setError(e.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  async function createItem() {
    if (!isFormValid) return
    setError(null)
    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description }),
      })
      if (!res.ok) throw new Error(`Failed to create (${res.status})`)
      setName('')
      setDescription('')
      await fetchItems()
    } catch (e: any) {
      setError(e.message || 'Unknown error')
    }
  }

  async function updateItem(id: number, patch: Partial<Item>) {
    setError(null)
    try {
      const res = await fetch(`${API_BASE}${id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      if (!res.ok) throw new Error(`Failed to update (${res.status})`)
      await fetchItems()
    } catch (e: any) {
      setError(e.message || 'Unknown error')
    }
  }

  async function deleteItem(id: number) {
    setError(null)
    try {
      const res = await fetch(`${API_BASE}${id}/`, { method: 'DELETE' })
      if (!res.ok) throw new Error(`Failed to delete (${res.status})`)
      await fetchItems()
    } catch (e: any) {
      setError(e.message || 'Unknown error')
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Items</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ flex: 2, padding: 8 }}
        />
        <button onClick={createItem} disabled={!isFormValid}>
          Add
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && (
        <p style={{ color: 'crimson' }}>
          {error}
        </p>
      )}

      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: 8,
              padding: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <input
              value={item.name}
              onChange={(e) => updateItem(item.id, { name: e.target.value })}
              style={{ flex: 1, padding: 6 }}
            />
            <input
              value={item.description || ''}
              onChange={(e) => updateItem(item.id, { description: e.target.value })}
              style={{ flex: 2, padding: 6 }}
            />
            <button onClick={() => deleteItem(item.id)} style={{ color: 'crimson' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}