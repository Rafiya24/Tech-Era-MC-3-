import './index.css'
import {Link} from 'react-router-dom'

const Header = () => (
  <div className="nav">
    <Link to="/">
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/website-logo-img.png"
        className="logo"
        alt="website logo"
      />
    </Link>
  </div>
)

export default Header
