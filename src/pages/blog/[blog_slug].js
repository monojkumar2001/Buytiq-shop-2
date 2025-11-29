import ShopComponent from '@/hooks/ShopComponent'

const ProductPage = ({ shop_url, blog_slug }) => {
    return (
        <div>
            <ShopComponent
                shop_url={shop_url}  // Passing shop_url as a prop
                blog_slug={blog_slug}  // Passing blog_slug to ShopComponent
                page="single-blog"
            />
        </div>
    )
}

export default ProductPage

// getServerSideProps function to get the blog_slug and shop_url
export async function getServerSideProps(context) {
    // Extract blog_slug from the URL
    const { blog_slug } = context.params;

    // Extract shop_url from the request headers
    const shop_url = context.req.headers.host; // Get the host name, e.g. 'bitsofdev.online'

    // If shop_url or blog_slug is missing, handle the case (optional, can add error handling)
    if (!blog_slug || !shop_url) {
        return {
            notFound: true, // Return 404 if parameters are missing
        };
    }

    // Return the shop_url and blog_slug as props
    return {
        props: { shop_url, blog_slug },
    }
}
