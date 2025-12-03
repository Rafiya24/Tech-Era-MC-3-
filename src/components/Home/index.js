import {Component} from 'react'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'INPROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {apiStatus: apiStatusConstants.initial, coursesList: []}

  componentDidMount = () => {
    this.getCourses()
  }

  onSuccess = data => {
    this.setState({apiStatus: apiStatusConstants.success, coursesList: data})
  }

  getCourses = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const response = await fetch('https://apis.ccbp.in/te/courses')
    const data = await response.json()
    const fetchedData = data.courses.map(each => ({
      id: each.id,
      name: each.name,
      logoUrl: each.logo_url,
    }))
    if (response.ok === true) {
      this.onSuccess(fetchedData)
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {coursesList} = this.state
    console.log(coursesList)

    return (
      <>
        <h1 className="heading">Courses</h1>
        <ul className="courses-container">
          {coursesList.map(each => (
            <li key={each.id}>
              <Link to={`courses/${each.id}`} className="list-item">
                <img
                  src={each.logoUrl}
                  className="course-logo"
                  alt={each.name}
                />
                <p className="course-name">{each.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </>
    )
  }

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#4656a1" height="50" width="50" />
    </div>
  )

  onClickRetry = () => {
    this.getCourses()
  }

  renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" className="button" onClick={this.onClickRetry}>
        Retry
      </button>
    </div>
  )

  renderCourses = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="bg-container">{this.renderCourses()}</div>
      </>
    )
  }
}

export default Home
