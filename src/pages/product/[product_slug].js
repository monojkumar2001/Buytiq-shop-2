import ShopComponent from '@/hooks/ShopComponent'

const ProductPage = ({ shop_url, product_slug }) => {
    return (
        <div>
            <ShopComponent
                shop_url={shop_url}  // Passing shop_url as a prop
                product_slug={product_slug}  // Passing product_slug to ShopComponent
                page="single-product"
            />
        </div>
    )
}

export default ProductPage

// getServerSideProps function to get the product_slug and shop_url
export async function getServerSideProps(context) {
    // Extract product_slug from the URL
    const { product_slug } = context.params;

    // Extract shop_url from the request headers
    const shop_url = context.req.headers.host; // Get the host name, e.g. 'bitsofdev.online'

    // If shop_url or product_slug is missing, handle the case (optional, can add error handling)
    if (!product_slug || !shop_url) {
        return {
            notFound: true, // Return 404 if parameters are missing
        };
    }

    // Return the shop_url and product_slug as props
    return {
        props: { shop_url, product_slug },
    }
}
