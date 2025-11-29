import ShopComponent from '@/hooks/ShopComponent'

const CategoryPage = ({ shop_url, category_id }) => {
    return (
        <div>
            <ShopComponent
                shop_url={shop_url}
                category_id={category_id} // Ensure this is passed correctly
                page="category"
            />
        </div>
    )
}

export default CategoryPage

// getServerSideProps function to fetch the dynamic parameters
export async function getServerSideProps(context) {
    // Extract category_id from the URL
    const { category_id } = context.params;

    // Extract shop_url from the request headers (host)
    const shop_url = context.req.headers.host; // Get the host name, e.g. 'bitsofdev.online'

    // If category_id or shop_url is missing, handle the case (optional, can add error handling)
    if (!category_id || !shop_url) {
        return {
            notFound: true, // Return 404 if parameters are missing
        };
    }

    // Return the shop_url and category_id as props
    return {
        props: { shop_url, category_id },
    }
}
