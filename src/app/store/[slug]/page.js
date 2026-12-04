import { notFound } from 'next/navigation'
import { getStorefrontBusiness, getStorefrontProducts } from '../../lib/storefront'
import StorefrontClient from '../../../app/store/[slug]/StorefrontClient'

export const revalidate = 60

export default async function StorePage({ params }) {
  const { slug } = await params

  const business = await getStorefrontBusiness(slug)
  if (!business) {
    notFound()
  }

  const products = await getStorefrontProducts(business.id)

  return <StorefrontClient business={business} products={products} slug={slug} />
}
