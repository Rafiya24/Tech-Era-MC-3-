import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'INPROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class CourseItemDetail extends Component {
  state = {apiStatus: apiStatusConstants.initial, course: null}

  componentDidMount = () => {
    this.getEachItem()
  }

  onSuccess = data => {
    this.setState({apiStatus: apiStatusConstants.success, course: data})
  }

  onFailure = () => {
    this.setState({apiStatus: apiStatusConstants.failure})
  }

  getEachItem = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    console.log(id)
    const response = await fetch(`https://apis.ccbp.in/te/courses/${id}`)
    const data = await response.json()
    console.log(data.course_details)
    const eachItem = data.course_details
    const fetchedData = {
      id: eachItem.id,
      description: eachItem.description,
      imageUrl: eachItem.image_url,
      name: eachItem.name,
    }
    if (response.ok === true) {
      this.onSuccess(fetchedData)
    } else {
      this.onFailure()
    }
  }

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#4656a1" height="50" width="50" />
    </div>
  )

  onClickRetry = () => {
    this.getEachItem()
  }

  renderFailureView = () => (
    <div className="item-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
        alt="failure view"
        className="item-failure-img"
      />
      <h1 className="item-failure-heading">Oops! Something Went Wrong</h1>
      <p className="item-failure-para">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" className="item-button" onClick={this.onClickRetry}>
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {course} = this.state
    const {name, description, imageUrl} = course
    return (
      <div className="thumnail">
        <img src={imageUrl} alt={name} />
        <div className="sub-thumnail">
          <h1 className="each-item-heading">{name}</h1>
          <p className="each-item-para ">{description}</p>
        </div>
      </div>
    )
  }

  renderEachItem = () => {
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
      <div>
        <Header />
        <div className="the-item-container">{this.renderEachItem()}</div>
      </div>
    )
  }
}

export default CourseItemDetail
