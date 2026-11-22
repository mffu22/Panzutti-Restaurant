import { Link } from 'react-router-dom'
import '../styles/Breadcrumb.css'

function Breadcrumb({ page }) {
  return (
    <section className="breadcrumb">
      <div className="breadcrumb-content">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{page}</span>
      </div>
    </section>
  )
}

export default Breadcrumb