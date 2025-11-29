import { sectionTypes } from '@/data/sectionTypes'
const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL

// Mock API service that simulates Laravel backend
export const mockApiService = {
    // GET /api/sections
    getSections: async () => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500))
        return sectionTypes
    },

    // GET /api/page-builder/slug/{slug}
    getPageBySlug: async slug => {
        try {
            // API Call
            const response = await fetch(
                `${API_BASE_URL}/api/landing-pages/${slug}`,
                {
                    headers: {
                        Accept: 'application/json',
                    },
                },
            )

            if (!response.ok) {
                throw new Error('Page not found')
            }

            const data = await response.json()

            // Ensure sections is parsed if it's a string
            const parsedSections =
                typeof data.data.sections === 'string'
                    ? JSON.parse(data.data.sections)
                    : data.data.sections

            // Format like your mockPages

            const formattedPage = {
                id: data.data.id,
                title: data.data.title,
                slug: data.data.slug,
                status: data.data.status,
                meta_description: data.data.meta_description,
                meta_keywords: data.data.meta_keywords,
                sections: parsedSections,
                created_at: data.data.created_at,
                updated_at: data.data.updated_at,
            }

            return formattedPage
        } catch (error) {
            console.error('Error fetching page:', error.message)
            throw new Error('Failed to load landing page')
        }
    },
    // GET /api/page-builder/{id}
    getPage: async pageId => {
        try {
            // API call to fetch landing page data for editing
            const response = await fetch(
                `${API_BASE_URL}/api/landing-pages/${pageId}/edit`,
                {
                    headers: {
                        Accept: 'application/json',
                    },
                },
            )

            if (!response.ok) {
                throw new Error('Failed to fetch page')
            }

            const data = await response.json()

            const formattedPage = {
                id: data.id,
                title: data.title,
                product_id: data.product_id,
                slug: data.slug,
                status: data.status,
                meta_description: data.meta_description,
                meta_keywords: data.meta_keywords,
                facebook_pixel: data.facebook_pixel,
                color: data.color,
                domain: data.domain,
                sections:
                    typeof data.sections === 'string'
                        ? JSON.parse(data.sections)
                        : data.sections,
                created_at: data.created_at,
                updated_at: data.updated_at,
            }

            return formattedPage
        } catch (error) {
            console.error('Error fetching page:', error.message)
            throw error
        }
    },

    savePage: async (pageId, pageData) => {
        try {
            const url = pageId
                ? `${API_BASE_URL}/api/page-builder/${pageId}`
                : `${API_BASE_URL}/api/page-builder`

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    title: pageData.title || 'My Landing Page',
                    sections: pageData.sections || [],
                    status: pageData.status || 'draft',
                    meta_description: pageData.meta_description || '',
                    meta_keywords: pageData.meta_keywords || '',
                }),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            const result = await response.json()
            return result
        } catch (error) {
            console.error('Error saving page:', error)
            throw error
        }
    },

    getPages: async (filters = {}) => {
        try {
            const queryParams = new URLSearchParams()
            if (filters.user_id) queryParams.append('user_id', filters.user_id) // ✅ required
            if (filters.search) queryParams.append('search', filters.search) // optional

            const url = `${API_BASE_URL}/api/page-builder/pages${
                queryParams.toString() ? '?' + queryParams.toString() : ''
            }`

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
            })

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            const result = await response.json()
            return result.data
        } catch (error) {
            console.error('Error fetching pages:', error)
            throw error
        }
    },

    // getPages: async (filters = {}) => {
    //     try {
    //         const queryParams = new URLSearchParams()

    //         if (filters.status) queryParams.append('status', filters.status)
    //         if (filters.search) queryParams.append('search', filters.search)

    //         const url = `${API_BASE_URL}/api/page-builder/pages${queryParams.toString() ? '?' + queryParams.toString() : ''
    //             }`

    //         const response = await fetch(url, {
    //             method: 'GET',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //                 Accept: 'application/json',
    //             },
    //         })

    //         if (!response.ok) {
    //             throw new Error(`HTTP error! status: ${response.status}`)
    //         }

    //         const result = await response.json()
    //         return result.data
    //     } catch (error) {
    //         console.error('Error fetching pages:', error)
    //         // Return mock data for development
    //         await new Promise(resolve => setTimeout(resolve, 500))
    //         return {
    //             data: [
    //                 {
    //                     id: 1,
    //                     title: 'My Landing Page',
    //                     slug: 'my-landing-page',
    //                     status: 'published',
    //                     meta_description:
    //                         'Amazing landing page for our products',
    //                     meta_keywords: 'landing, page, products',
    //                     sections: [{ id: 'section-1', type: 'hero' }],
    //                     created_at: new Date().toISOString(),
    //                     updated_at: new Date().toISOString(),
    //                 },
    //                 {
    //                     id: 2,
    //                     title: 'Product Launch Page',
    //                     slug: 'product-launch',
    //                     status: 'draft',
    //                     meta_description: 'Exciting new product launch',
    //                     meta_keywords: 'product, launch, new',
    //                     sections: [{ id: 'section-1', type: 'hero' }],
    //                     created_at: new Date().toISOString(),
    //                     updated_at: new Date().toISOString(),
    //                 },
    //             ],
    //         }
    //     }
    // },

    // Update page metadata
    updatePageMeta: async (pageId, pageData) => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Updating page meta:', pageId, pageData)
        return { success: true, message: 'Page updated successfully' }
    },

    // Delete page
    deletePage: async pageId => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Deleting page:', pageId)
        return { success: true, message: 'Page deleted successfully' }
    },

    // Duplicate page
    duplicatePage: async pageId => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Duplicating page:', pageId)
        return { success: true, message: 'Page duplicated successfully' }
    },

    // ==========================================
    // CUSTOM DOMAINS APIs
    // ==========================================

    // Get all domains
    getDomains: async () => {
        await new Promise(resolve => setTimeout(resolve, 500))
        return [
            {
                id: 1,
                domain: 'example.com',
                page_id: 1,
                is_active: true,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            },
            {
                id: 2,
                domain: 'mystore.com',
                page_id: 2,
                is_active: false,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            },
        ]
    },

    // Create domain
    createDomain: async domainData => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Creating domain:', domainData)
        return { success: true, message: 'Domain created successfully' }
    },

    // Update domain
    updateDomain: async (domainId, domainData) => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Updating domain:', domainId, domainData)
        return { success: true, message: 'Domain updated successfully' }
    },

    // Delete domain
    deleteDomain: async domainId => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Deleting domain:', domainId)
        return { success: true, message: 'Domain deleted successfully' }
    },

    // ==========================================
    // SECTION MANAGEMENT APIs
    // ==========================================

    // Get section types
    getSectionTypes: async () => {
        await new Promise(resolve => setTimeout(resolve, 300))
        return [
            { type: 'notice', name: 'Notice Bar' },
            { type: 'header', name: 'Header' },
            { type: 'hero', name: 'Hero Section' },
            { type: 'about', name: 'About Us' },
            { type: 'features', name: 'Features' },
            { type: 'product_details', name: 'Product Details' },
            { type: 'landing_product', name: 'Landing Product' },
            { type: 'product_feature', name: 'Product Features' },
            { type: 'why_choose_us', name: 'Why Choose Us' },
            { type: 'testimonials', name: 'Testimonials' },
            { type: 'pricing', name: 'Pricing Plans' },
            { type: 'customer_reviews', name: 'Customer Reviews' },
            { type: 'cta', name: 'Call to Action' },
            { type: 'contact', name: 'Contact Us' },
            { type: 'modern_hero', name: 'Modern Hero (Tailwind)' },
            { type: 'newsletter', name: 'Newsletter' },
            { type: 'order_form', name: 'Order Form' },
            { type: 'footer', name: 'Footer' },
            { type: 'simple_footer', name: 'Simple Footer' },
        ]
    },

    // Create section
    createSection: async sectionData => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Creating section:', sectionData)
        return { success: true, message: 'Section created successfully' }
    },

    // Update section
    updateSection: async (sectionId, sectionData) => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Updating section:', sectionId, sectionData)
        return { success: true, message: 'Section updated successfully' }
    },

    // Delete section
    deleteSection: async sectionId => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Deleting section:', sectionId)
        return { success: true, message: 'Section deleted successfully' }
    },

    // Duplicate section
    duplicateSection: async sectionId => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Duplicating section:', sectionId)
        return { success: true, message: 'Section duplicated successfully' }
    },

    // Toggle section status
    toggleSectionStatus: async sectionId => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Toggling section status:', sectionId)
        return { success: true, message: 'Section status updated successfully' }
    },

    // Update section order
    updateSectionOrder: async sections => {
        await new Promise(resolve => setTimeout(resolve, 500))
        console.log('Updating section order:', sections)
        return { success: true, message: 'Section order updated successfully' }
    },

    // Get section statistics
}
