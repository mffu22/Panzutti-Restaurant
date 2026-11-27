import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Menu.css'
import Breadcrumb from '../components/Breadcrumb'

const categories = [
  'All',
  'Side Bites',
  'Fresh Sides',
  'Morning Mood',
  'All Day Panuozzo',
  'Sweet Panuozzo & More',
  'Signatures',
]

export const products = [
  // Side Bites
  {
    category: 'Side Bites',
    name: 'Fried Truffle Buffalo Balls',
    price: 145,
    image: '/fried-truffle-buffalo-balls.jpg',
    description: '5 fried buffalo cheese balls with truffle mayo, parmesan cheese and parsley.',
  },
  {
    category: 'Side Bites',
    name: 'Rustic Wedges',
    price: 119,
    image: '/rustic-wedges.jpg',
    description: 'Fried potato wedges with rosemary oil, garlic parmesan sauce and parmesan.',
  },
  {
    category: 'Side Bites',
    name: 'Sausage Arancini Balls',
    price: 159,
    image: '/sausage-arancini-balls.jpg',
    description: '3 fried arancini balls stuffed with sausage, with parmesan and marinara sauce.',
  },
  {
    category: 'Side Bites',
    name: 'Chicken Arancini Balls',
    price: 139,
    image: '/chicken-arancini-balls .jpg',
    description: '3 fried arancini balls stuffed with chicken, with parmesan and marinara sauce.',
  },
  {
    category: 'Side Bites',
    name: 'Shrimp Arancini Balls',
    price: 179,
    image: '/shrimp-arancini-balls.jpg',
    description: '3 fried arancini balls stuffed with shrimp, with parmesan and marinara sauce.',
  },
  {
    category: 'Side Bites',
    name: 'Chicken Rolls',
    price: 215,
    image: '/chicken-rolls.jpg',
    description: '2 fried chicken rolls with bacon and mixed cheese, served with marinara sauce.',
  },
  {
    category: 'Side Bites',
    name: 'Chips',
    price: 79,
    image: '/chips.jpg',
    description: 'Classic salted fried chips with ketchup.',
  },

  // Fresh Sides
  {
    category: 'Fresh Sides',
    name: 'Original Caprese',
    price: 240,
    image: '/original-caprese.jpg',
    description: 'Rocca, cherry tomatoes, baby buffalo mozzarella, basil, pesto and balsamic glaze.',
  },
  {
    category: 'Fresh Sides',
    name: 'Arugula Lemon Shrimp',
    price: 260,
    image: '/arugula-lemon-shrimp.jpg',
    description: 'Rocca, grilled shrimp, sun-dried tomatoes, shaved parmesan and lemon dressing.',
  },
  {
    category: 'Fresh Sides',
    name: 'Peach Bliss',
    price: 340,
    image: '/peach-bliss.jpg',
    description: 'Whole burrata, peaches, rocca, cherry tomatoes and bresaola with our special dressing and balsamic glaze.',
  },
  {
    category: 'Fresh Sides',
    name: 'Classic Caesar',
    price: 210,
    image: '/classic-caesar.jpg',
    description: 'Batavia lettuce, grilled chicken, parmesan, croutons, Caesar dressing and lemon zest.',
  },

  // Morning Mood
  {
    category: 'Morning Mood',
    name: 'Capri',
    price: 195,
    image: '/capri.jpg',
    description: 'A freshly made sourdough panuozzo with creamy buffalo mozzarella, ripe tomatoes, fresh basil, pesto and balsamic glaze.',
  },
  {
    category: 'Morning Mood',
    name: 'Easy Morning',
    price: 159,
    image: '/easy-morning.jpg',
    description: 'Soft creamy scrambled eggs, parmesan and fresh rocca tucked inside our freshly made sourdough panuozzo.',
  },
  {
    category: 'Morning Mood',
    name: 'The Comfort',
    price: 179,
    image: '/the-comfort.jpg',
    description: 'A golden fried sourdough panuozzo filled with rich marinara, fresh mozzarella, basil and parmesan, served with a classic salad or crispy fried chips.',
  },
  {
    category: 'Morning Mood',
    name: 'Fresh and Smoked',
    price: 379,
    image: '/fresh-and-smoked.jpg',
    description: 'Premium smoked salmon, cream cheese, rocca, pickled onions and capers in a freshly made sourdough panuozzo.',
  },
  {
    category: 'Morning Mood',
    name: 'Deli Delights',
    price: 329,
    image: '/deli-delights.jpg',
    description: 'Silky burrata, smoked turkey, delicate bresaola and crisp lettuce, finished with a drizzle of balsamic glaze.',
  },
  {
    category: 'Morning Mood',
    name: 'Everyday Routine',
    price: 225,
    image: '/everyday-routine.jpg',
    description: 'Smoked turkey, lettuce, cheddar and sun-dried tomatoes, finished with our rich garlic parmesan sauce.',
  },
  {
    category: 'Morning Mood',
    name: 'Caramelized Beef',
    price: 219,
    image: '/caramelized-beef.jpg',
    description: 'Premium roast beef, slow-caramelized onions, fresh rocca and tangy pickles with a creamy pepper mayo.',
  },
  {
    category: 'Morning Mood',
    name: 'The Local',
    price: 159,
    image: '/the-local.jpg',
    description: 'An Egyptian-inspired filling: crispy ta’ameya with creamy tahini, rocca, tomatoes and pickles, served with fried chips on the side.',
  },
  {
    category: 'Morning Mood',
    name: 'Marinara Shakshouka',
    price: 159,
    image: '/marinara-shakshouka.jpg',
    description: 'Creamy shakshouka-style scrambled eggs, rich marinara, parmesan and rocca in our freshly made sourdough panuozzo.',
  },

  // All Day Panuozzo
  {
    category: 'All Day Panuozzo',
    name: 'Chicken Cream Alfredo',
    price: 250,
    image: '/chicken-cream-alfredo.jpg',
    description: 'Grilled chicken breast, fresh rocca and parmesan with a creamy alfredo mushroom sauce in a freshly made sourdough panuozzo.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Caesar Club',
    price: 245,
    image: '/caesar-club.jpg',
    description: 'Inspired by the timeless Caesar salad: grilled chicken breast, lettuce, parmesan and rich Caesar dressing.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Golden Chicken Parm',
    price: 275,
    image: '/golden-chicken-parm.jpg',
    description: 'Crispy fried sourdough panuozzo with marinara and gooey melted mozzarella, golden fried chicken breast, rocca, basil and parmesan.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Grilled Chicken Pesto',
    price: 265,
    image: '/grilled-chicken-pesto.jpg',
    description: 'Grilled chicken breast, sun-dried tomatoes, parmesan and creamy pesto mayo.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Truffle State',
    price: 340,
    image: '/truffle-state.jpg',
    description: 'Smashed beef patties, sautéed mushrooms, cheddar, caramelized onions, parmesan and our rich truffle mayo.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Philly Sausage',
    price: 275,
    image: '/philly-sausage.jpg',
    description: 'Sausage, mushrooms, colored bell peppers, caramelized onions and cheddar, finished with our signature smoked sauce.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Brisket Sesame',
    price: 340,
    image: '/brisket-sesame.jpg',
    description: 'Tender brisket, crisp Asian slaw, rich gravy and pepper mayo, finished with our smoky sauce and roasted sesame.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Shrimp Luxe',
    price: 360,
    image: '/shrimp-luxe.jpg',
    description: 'Golden crispy shrimp coated in bold dynamite sauce with fresh lettuce.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Hot Honey Pepperoni',
    price: 205,
    image: '/hot-honey-pepperoni.jpg',
    description: 'Loaded with mozzarella cheese and pepperoni grilled to crispy perfection and finished with our signature hot honey sauce.',
  },
  {
    category: 'All Day Panuozzo',
    name: 'Shrimp & Zest',
    price: 360,
    image: '/shrimp-and-zest.jpg',
    description: 'Grilled shrimp with a zesty lemon dill sauce, fresh rocca and shaved parmesan.',
  },

  // Sweet Panuozzo & More
  {
    category: 'Sweet Panuozzo & More',
    name: 'Nutella Panuozzo',
    price: 185,
    image: '/nutella-panuozzo.jpg',
    description: 'An irresistible, freshly made cocoa-dough panuozzo filled generously with creamy Nutella.',
  },
  {
    category: 'Sweet Panuozzo & More',
    name: 'Chocolate Temptation',
    price: 270,
    image: '/chocolate-temptation.jpg',
    description: 'Original panuozzo dough filled with mascarpone and melted marshmallow, topped with Nutella and crushed hazelnuts.',
  },
  {
    category: 'Sweet Panuozzo & More',
    name: 'Iconic Tiramisu',
    price: 295,
    image: '/iconic-tiramisu.jpg',
    description: 'The dessert everyone agrees on: rich mascarpone cream, coffee-soaked lady fingers and a cocoa powder finish.',
  },

  // Signatures
  {
    category: 'Signatures',
    name: 'Fizz Craft',
    price: 175,
    image: '/fizz-craft.jpg',
    description: 'Mixed berries meet peach in a sparkling citrus refresher.',
  },
  {
    category: 'Signatures',
    name: 'Fizzy Delight',
    price: 175,
    image: '/fizzy-delight.jpg',
    description: 'Blueberry, mint and fizz — simple, fresh and uplifting.',
  },
  {
    category: 'Signatures',
    name: 'Power Plus',
    price: 165,
    image: '/power-plus.jpg',
    description: 'Hibiscus, mint and citrus with a sparkling energy kick.',
  },
  {
    category: 'Signatures',
    name: 'White Energy',
    price: 195,
    image: '/white-energy.webp',
    description: 'Strawberry and passion fruit boosted with White Coconut Red Bull.',
  },
  {
    category: 'Signatures',
    name: 'Passion Fruit',
    price: 165,
    image: '/passion-fruit.jpg',
    description: 'An exotic tropical cooler with passion fruit, mint and citrus.',
  },
  {
    category: 'Signatures',
    name: 'Kiwi Chiller',
    price: 175,
    image: '/kiwi-chiller.jpg',
    description: 'Fresh kiwi and mint blended into the ultimate refreshing chill.',
  },
]

function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const searchAliases = {
    sweets: ['Sweet Panuozzo & More'],
    desserts: ['Sweet Panuozzo & More'],
    dessert: ['Sweet Panuozzo & More'],
    drinks: ['Signatures'],
    drink: ['Signatures'],
    beverages: ['Signatures'],
    salads: ['Fresh Sides'],
    salad: ['Fresh Sides'],
    sides: ['Side Bites', 'Fresh Sides'],
    appetizers: ['Side Bites'],
    appetizer: ['Side Bites'],
    breakfast: ['Morning Mood'],
    morning: ['Morning Mood'],
    sandwiches: ['Morning Mood', 'All Day Panuozzo'],
    sandwich: ['Morning Mood', 'All Day Panuozzo'],
    panuozzo: ['Morning Mood', 'All Day Panuozzo', 'Sweet Panuozzo & More'],
  }

  const filteredProducts = products.filter((product) => {
    const searchText = searchTerm.toLowerCase().trim()

    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory

    const matchesNameOrDescription =
      product.name.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText)

    const matchedAliasCategories = searchAliases[searchText] || []

    const matchesAlias = matchedAliasCategories.includes(product.category)

    return (
      matchesCategory &&
      (matchesNameOrDescription || matchesAlias)
    )
  })

  const displayedCategories =
    activeCategory === 'All'
      ? categories.filter((category) => category !== 'All')
      : [activeCategory]

  return (
    <main className="menu-page">
      <Breadcrumb page="Menu" />

      <section className="menu-hero">
        <h1>Our Menu</h1>
        <p>Discover our handcrafted flavors and favorites.</p>
      </section>

      <section className="menu-content">
        <aside className="menu-sidebar">
          <div className="menu-search">
            <input
              type="text"
              placeholder="Search menu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="menu-categories">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? 'active' : ''}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </aside>

        <div className="menu-list">
          {displayedCategories.map((category) => {
            const categoryProducts = filteredProducts.filter(
              (product) => product.category === category
            )

            if (categoryProducts.length === 0) return null

            return (
              <section className="menu-category-section" key={category}>
                <h2>{category}</h2>

                <div className="menu-category-products">
                  {categoryProducts.map((product) => (
                    <Link
                      to={`/menu/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
                      className="menu-item-link"
                      key={product.name}
                    >
                      <article className="menu-item">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="menu-item-image"
                        />

                        <div className="menu-item-info">
                          <h3>{product.name}</h3>
                          <p>{product.description}</p>
                        </div>

                        <span className="menu-item-price">
                          EGP {product.price}
                        </span>
                      </article>
                    </Link>
                  ))}
                </div>
              </section>
            )
          })}

          {filteredProducts.length === 0 && (
            <p className="menu-no-results">No items found.</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default Menu             