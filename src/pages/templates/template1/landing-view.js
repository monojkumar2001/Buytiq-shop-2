import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import dynamic from 'next/dynamic'
// import { mockApiService } from '../../services/mockApiService'
import Head from 'next/head'
import { mockApiService } from '../../../../services/mockApiService'
import { useShop } from '@/hooks/ShopContext'

// Dynamically import SectionRenderer to prevent SSR issues
const SectionRenderer = dynamic(
    () => import('../../../components/DropLanding/SectionRenderer'),
    { ssr: false },
)
export default function ViewLandingPage({ shop_url, landing_slug }) {
    const { shop } = useShop()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const router = useRouter()
    const { slug } = router.query
    const [page, setPage] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (landing_slug) {
            loadPageBySlug(landing_slug)
        }
    }, [landing_slug])

    const loadPageBySlug = async pageSlug => {
        try {
            setLoading(true)
            setError(null)
            const pageData = await mockApiService.getPageBySlug(pageSlug)
            setPage(pageData)
        } catch (error) {
            console.error('Error loading page:', error)
            setError('Page not found')
        } finally {
            setLoading(false)
        }
    }
    const fontUrl = typeof window !== 'undefined' ? window.location.href : ''

    console.log('Page data:', page)

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="text-center">
                    <div className="lds-spinner">
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>
                </div>
            </div>
        )
    }

    if (error || !page) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="text-center">
                    <i className="bi bi-exclamation-triangle display-1 text-warning mb-3"></i>
                    <h2>Page Not Found</h2>
                    <p className="text-muted">
                        The landing page you're looking for doesn't exist.
                    </p>
                    <button
                        className="btn btn-primary"
                        onClick={() => router.push('/')}>
                        Go to Page Builder
                    </button>
                </div>
            </div>
        )
    }

    return (
        <>
            <Head>
                <title>{page?.meta_title || page?.title}</title>

                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={`${fontUrl}`} />
                <link rel="canonical" href={`${fontUrl}`} />

                <meta name="description" content={page?.meta_description} />
                <meta
                    property="og:description"
                    content={page?.meta_description}
                />

                <meta
                    property="og:title"
                    content={page?.meta_title || page?.title}
                />
                <meta
                    property="og:image"
                    content={
                        `${baseUri}/${shop?.logo}` || '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    property="image"
                    content={
                        `${baseUri}/${shop?.logo}` || '/assets/img/meta/1.jpg'
                    }
                />

                <meta
                    name="keywords"
                    content={
                        page?.meta_keywords ||
                        'landing page, deals, ecommerce, products, BuyTiq'
                    }
                />

                <meta name="robots" content="index, follow" />
                <link
                    rel="icon"
                    type="image/png"
                    href={`${baseUri}/${shop?.logo}`}
                />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
            </Head>

            <div className="landing-page-view">
                {page.sections &&
                    page.sections.map((section, index) => (
                        <div
                            key={section.id || index}
                            className="view-only-section">
                            <SectionRenderer
                                landing_slug={landing_slug}
                                key={section.id || index}
                                section={section}
                                onUpdate={() => {}} // Read-only mode - no updates allowed
                                isViewMode={true} // Pass view mode flag
                            />
                        </div>
                    ))}
            </div>
        </>
    )
}
