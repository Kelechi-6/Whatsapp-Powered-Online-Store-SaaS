import { Store } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="store-shell">
      <div className="store-error">
        <Store size={48} />
        <h2>Store not found</h2>
        <p>This store may not exist or has been deactivated.</p>
      </div>
    </main>
  )
}
