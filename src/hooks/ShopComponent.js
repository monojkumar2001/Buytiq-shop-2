import useSWR from 'swr'
import dynamic from 'next/dynamic'
import Loading from '@/components/Loading'
import UnderMaintenance from '@/components/UnderMaintenance/index'
import NProgress from 'nprogress'
// Fetcher function to fetch data from the API
const fetcher = url => fetch(url).then(res => res.json())

const ShopComponent = ({
    shop_url,
    page,
    category_id,
    product_slug,
    blog_slug,
    landing_slug,
    query,
}) => {
    // Set base URI for backend
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    // Use the shop_url (domain_name) in the API endpoint
    const { data, error } = useSWR(
        `${baseUri}/api/view-shop/domain/${shop_url}`, // Using shop_url here
        fetcher,
        {
            dedupingInterval: 600000, // 10 minutes
            revalidateOnFocus: false, // Don't re-fetch on focus
            shouldRetryOnError: false, // Don't retry on error
            fallbackData: { shop: { template: null } }, // Initial data
        },
    )

    // If there's an error, display it
    if (error) {
        return <div>Loading Field Shop: {error.message}</div>
    }

    if (data.shop) {
        // Update the CSS variable only after fetching data
        if (data.shop.color) {
            document.documentElement.style.setProperty(
                '--primary-color',
                data.shop.color,
            )
        }
    } else {
        setError('Shop not found')
    }

    // If no data, show loading spinner
    if (!data || !data.shop) {
        return <Loading />
    }

    const { shop } = data
    const { template, status } = shop // Get status from shop

    // Check if the shop is under maintenance (status 2)
    if (status === 2) {
        return <UnderMaintenance shop={shop} />
    }

    return (
        <>
            {template && (
                <TemplateView
                    templateId={template.id}
                    shop={shop}
                    page={page}
                    category_id={category_id}
                    product_slug={product_slug}
                    blog_slug={blog_slug}
                    landing_slug={landing_slug}
                    query={query}
                />
            )}
        </>
    )
}

// Dynamically import the template component based on the templateId and page name
function TemplateView({
    templateId,
    shop,
    page,
    category_id,
    product_slug,
    blog_slug,
    landing_slug,
    query,
}) {
    const TemplateComponent = dynamic(
        () => {
            if (typeof window !== 'undefined') {
                NProgress.start() // Start loading bar only on client-side
            }
            return import(`../pages/templates/template${templateId}/${page}.js`)
                .then(mod => {
                    if (typeof window !== 'undefined') {
                        NProgress.done() // Stop loading bar after template loads
                    }
                    return mod
                })
                .catch(error => {
                    if (typeof window !== 'undefined') {
                        NProgress.done() // Stop loading bar on error
                    }
                    throw error
                })
        },
        { ssr: false, loading: () => <Loading /> },
    )

    return (
        <TemplateComponent
            shop={shop}
            category_id={category_id}
            product_slug={product_slug}
            blog_slug={blog_slug}
            landing_slug={landing_slug}
            query={query}
        />
    )
}

export default ShopComponent
