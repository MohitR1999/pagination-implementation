import './styles.css';

type ProductCardProps = {
    title: string;
    image: string;
};

const ProductCard = ({ title, image }: ProductCardProps) => {
    return (
        <div className='product-card'>
            <img src={image} alt={title} className='product-img'/>
            <h3>{title}</h3>
        </div>
    )
}

export { ProductCard }