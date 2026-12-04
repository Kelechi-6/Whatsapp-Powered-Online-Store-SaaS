import { unstable_cache } from 'next/cache'
import { createPublicClient } from './supabase/public'

const BUSINESS_FIELDS = 'id, name, slug, location, description, whatsapp_number, customization_settings'
const PRODUCT_FIELDS = 'id, name, slug, price, description, category, image_url'

export const getStorefrontBusiness = unstable_cache(
  async (slug) => {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('businesses')
      .select(BUSINESS_FIELDS)
      .eq('slug', slug)
      .eq('is_active', true)
      .maybeSingle()

    if (error) {
      console.error('Storefront business fetch error:', error)
      return null
    }
    return data
  },
  ['storefront-business'],
  { revalidate: 300, tags: ['storefront-business'] }
)

export const getStorefrontProducts = unstable_cache(
  async (businessId) => {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('products')
      .select(PRODUCT_FIELDS)
      .eq('business_id', businessId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Storefront products fetch error:', error)
      return []
    }
    return data || []
  },
  ['storefront-products'],
  { revalidate: 60, tags: ['storefront-products'] }
)
