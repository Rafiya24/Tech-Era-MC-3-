import Header from '../Header'
import './index.css'

const NotFound = () => (
  <>
    <Header />
    <div className="not-found-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/not-found-img.png"
        alt="not found"
        className="not-found-failure-img"
      />
      <h1 className="not-found-failure-heading">Page Not Found</h1>
      <p className="not-found-failure-para">
        We are sorry, the page you requested could not be found
      </p>
    </div>
  </>
)

export default NotFound
