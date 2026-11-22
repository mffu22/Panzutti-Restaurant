import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from './Menu'
import Breadcrumb from '../components/Breadcrumb'
import '../styles/Shop.css'

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [maxPrice, setMaxPrice] = useState(500)
  const [currentPage, setCurrentPage] = useState(1)

  const categories = [
    'All',
    ...new Set(products.map((product) => product.category)),
  ]

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === 'All' ||
      product.category === selectedCategory

    const priceMatch = product.price <= maxPrice

    return categoryMatch && priceMatch
  })

  const productsPerPage = 12
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  )

  const startIndex = (currentPage - 1) * productsPerPage

  const displayedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  )

  const bestSelling = products.slice(0, 3)
  const recommended = products.slice(3, 6)

  const getProductLink = (product) =>
    `/menu/${product.name.toLowerCase().replace(/\s+/g, '-')}`

  const changeCategory = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  return (
    <main className="shop-page">
      <Breadcrumb page="Shop" />

      <section className="shop-layout">

        {/* Sidebar */}
        <aside className="shop-sidebar">

          {/* Best Selling */}
          <div className="shop-sidebar-section">
            <h2>Best Selling</h2>

            {bestSelling.map((product) => (
              <Link
                to={getProductLink(product)}
                className="shop-small-product"
                key={product.name}
              >
                <img src={product.image} alt={product.name} />

                <div>
                  <p>{product.name}</p>
                  <span>EGP {product.price}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Price Filter */}
          <div className="shop-sidebar-section">
            <h2>Filter by Price</h2>

            <input
              type="range"
              min="0"
              max="500"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value))
                setCurrentPage(1)
              }}
              className="shop-price-slider"
            />

            <div className="shop-price-values">
              <span>EGP 0</span>
              <span>EGP {maxPrice}</span>
            </div>
          </div>

          {/* Categories */}
          <div className="shop-sidebar-section">
            <h2>Product Categories</h2>

            <ul className="shop-categories">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    className={
                      selectedCategory === category
                        ? 'shop-category-active'
                        : ''
                    }
                    onClick={() => changeCategory(category)}
                  >
                    <span>{category}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended */}
          <div className="shop-sidebar-section">
            <h2>Recommended</h2>

            {recommended.map((product) => (
              <Link
                to={getProductLink(product)}
                className="shop-small-product"
                key={product.name}
              >
                <img src={product.image} alt={product.name} />

                <div>
                  <p>{product.name}</p>
                  <span>EGP {product.price}</span>
                </div>
              </Link>
            ))}
          </div>

        </aside>

        {/* Products */}
        <section className="shop-products-section">

          <div className="shop-products-grid">
            {displayedProducts.map((product) => (
              <article className="shop-product-card" key={product.name}>
                <Link
                  to={getProductLink(product)}
                  className="shop-product-image"
                >
                  <img src={product.image} alt={product.name} />
                </Link>

                <div className="shop-product-info">
                  <Link
                    to={getProductLink(product)}
                    className="shop-product-name"
                  >
                    {product.name}
                  </Link>

                  <span className="shop-product-indicator">
                    <span></span>
                  </span>
                </div>

                <div className="shop-product-bottom">
                  <Link
                    to={getProductLink(product)}
                    className="shop-select-options"
                  >
                    Select Options
                  </Link>

                  <span className="shop-product-price">
                    EGP {product.price}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="shop-no-products">
              <h2>No products found</h2>
              <p>Try changing your category or price filter.</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="shop-pagination">
              <span>
                Page {currentPage} of {totalPages}
              </span>

              {Array.from(
                { length: totalPages },
                (_, i) => i + 1
              ).map((page) => (
                <button
                  key={page}
                  className={
                    currentPage === page
                      ? 'shop-page-active'
                      : ''
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
          )}

        </section>
      </section>
    </main>
  )
}

export default Shop