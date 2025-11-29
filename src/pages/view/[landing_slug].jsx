import ShopComponent from '@/hooks/ShopComponent'

const LandingViewPage = ({ shop_url, landing_slug }) => {
    return (
        <div>
            <ShopComponent
                shop_url={shop_url} // Passing shop_url as a prop
                landing_slug={landing_slug} // Passing landing_slug to ShopComponent
                page="landing-view"
            />
        </div>
    )
}

export default LandingViewPage

// getServerSideProps function to get the landing_slug and shop_url
export async function getServerSideProps(context) {
    // Extract landing_slug from the URL
    const { landing_slug } = context.params

    // Extract shop_url from the request headers
    const shop_url = context.req.headers.host // Get the host name, e.g. 'bitsofdev.online'

    // If shop_url or landing_slug is missing, handle the case (optional, can add error handling)
    if (!landing_slug || !shop_url) {
        return {
            notFound: true, // Return 404 if parameters are missing
        }
    }

    // Return the shop_url and landing_slug as props
    return {
        props: { shop_url, landing_slug },
    }
}
