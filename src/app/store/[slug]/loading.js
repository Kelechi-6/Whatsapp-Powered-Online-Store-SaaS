export default function Loading() {
  return (
    <main className="store-shell">
      <div className="store-nav" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="store-skeleton" style={{ width: 44, height: 44, borderRadius: '50%' }} />
          <div>
            <div className="store-skeleton" style={{ width: 120, height: 16, marginBottom: 6 }} />
            <div className="store-skeleton" style={{ width: 80, height: 12 }} />
          </div>
        </div>
      </div>

      <section className="store-hero" style={{ padding: '40px 20px' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div className="store-skeleton" style={{ width: 140, height: 24, marginBottom: 12, borderRadius: 20 }} />
          <div className="store-skeleton" style={{ width: '60%', maxWidth: 320, height: 32, marginBottom: 12 }} />
          <div className="store-skeleton" style={{ width: '80%', maxWidth: 480, height: 16 }} />
        </div>
      </section>

      <section className="store-content" style={{ padding: '30px 20px 60px' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div className="store-skeleton" style={{ height: 44, borderRadius: 8, marginBottom: 16 }} />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[...Array(5)].map((_, i) => (
              <div key={i} className="store-skeleton" style={{ width: 80, height: 32, borderRadius: 16 }} />
            ))}
          </div>
        </div>
      </section>

      <div className="products-grid" style={{ width: 'min(1120px, calc(100% - 48px))', margin: '0 auto 32px' }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="store-product-card" style={{ padding: 0 }}>
            <div className="store-product-image store-skeleton" style={{ height: 160 }} />
            <div style={{ padding: 12 }}>
              <div className="store-skeleton" style={{ width: '40%', height: 12, marginBottom: 8 }} />
              <div className="store-skeleton" style={{ width: '80%', height: 16, marginBottom: 8 }} />
              <div className="store-skeleton" style={{ width: '30%', height: 16 }} />
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
