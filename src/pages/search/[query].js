import ShopComponent from '@/hooks/ShopComponent'

const SearchPage = ({ shop_url, query }) => {
    return (
        <div>
            <ShopComponent shop_url={shop_url} query={query} page="search" />
        </div>
    )
}

export default SearchPage

export async function getServerSideProps(context) {
    const { query } = context.params

    const shop_url = context.req.headers.host; 

    if (!query || !shop_url) {
        return {
            notFound: true,
        }
    }

    return {
        props: { shop_url, query },
    }
}