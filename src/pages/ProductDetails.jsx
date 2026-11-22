import { useParams, Link } from 'react-router-dom'
import { products } from './Menu'
import Breadcrumb from '../components/Breadcrumb'
import { useCart } from '../context/CartContext'
import '../styles/ProductDetails.css'

function ProductDetails() {
  const { id } = useParams()

  const { addToCart } = useCart()

  const product = products.find(
    (item) =>
      item.name.toLowerCase().replace(/\s+/g, '-') === id
  )

  if (!product) {
    return (
      <main className="product-details-page">
        <Breadcrumb page="Product" />

        <div className="product-not-found">
          <h2>Product not found</h2>
          <Link to="/menu">Back to Menu</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="product-details-page">
      <Breadcrumb page={product.name} />

      <section className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <span className="product-details-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <p className="product-details-description">
            {product.description}
          </p>

          <span className="product-details-price">
            EGP {product.price}
          </span>

          <button
            className="product-details-add-cart"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <Link to="/menu" className="product-details-back">
            Back to Menu
          </Link>
        </div>
      </section>
    </main>
  )
}

export default ProductDetails