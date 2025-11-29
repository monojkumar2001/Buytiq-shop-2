import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const BlogSkeletonLoader = ({ count, height }) => {
    return (
        <div className="skeleton-container">
            {[...Array(count)].map((_, index) => (
                <div className="blog-content-wrapper" key={index}>
                    <div className="blog-item-img">
                        <Skeleton height={height} />
                    </div>
                    <div className="blog-content-item">
                        <Skeleton width="100%" height={40} />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default BlogSkeletonLoader
