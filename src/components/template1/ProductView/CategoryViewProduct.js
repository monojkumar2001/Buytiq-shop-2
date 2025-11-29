import Link from 'next/link'
import { TbMoodSad2 } from 'react-icons/tb'
import useSWR from 'swr'
const fetcher = url => fetch(url).then(res => res.json())
const CategoryViewProduct = ({ shop, baseUri }) => {
    const userId = shop?.user_id
    const { data, error, isLoading } = useSWR(
        `${baseUri}/api/shop-category/${userId}`,
        fetcher,
    )
    return (
        <div className="related-product category-view-product">
            <div className="product-header d-flex align-items-center justify-content-between">
                <div className="product-head">
                    <h2>Categories</h2>
                </div>
            </div>

            <div className="related-product-list">
                {data?.length === 0 ? (
                    <div className="search-product-item-list related-product-item-list">
                        <h2>
                            <TbMoodSad2 />
                        </h2>
                        <h3>No categories found.</h3>
                    </div>
                ) : (
                    data?.map((category, index) => (
                        <Link
                            key={category.id || index}
                            href={`/category/${category.id}`}>
                            <div className="related-product-list-item category-product-list-item">
                                <div className="related-product-img">
                                    <img
                                        src={
                                            category.image
                                                ? `${baseUri}/category_images/${category.image}`
                                                : '/assets/dynamic-images/category.png'
                                        }
                                        alt={category.name}
                                        className="dynamic-categori-img"
                                    />
                                </div>
                                <div className="related-product-list-content">
                                    <h4>{category.name}</h4>
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    )
}

export default CategoryViewProduct
