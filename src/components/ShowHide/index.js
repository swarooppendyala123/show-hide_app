import {Component} from 'react'
import './index.css'

class ShowHide extends Component {
  state = {showFirstName: false, showLastName :false}
  firstName = () => {
    this.setState(prevState => ({
      showFirstName: !prevState.showFirstName
    }))
  }

  lastName = () => {
    this.setState(prevState => ({
      showLastName: !prevState.showLastName
    }))
  }
  render() {
    const {showFirstName, showLastName} = this.state
    return (
      <div className="main-container">
        <h1 className="title">Show/Hide</h1>
        <div className="card-container">
          <div className="card">
            <button type="button" className="button" onClick={this.firstName}>
              Show/Hide Firstname
            </button>
            {showFirstName && <p className="name-card">Joe</p>}
          </div>

          <div className="card">
            <button type="button" className="button" onClick={this.lastName}>
              Show/Hide Lastname
            </button>
            {showLastName && <p className="name-card">Jonas</p>}
          </div>
        </div>
      </div>
    )
  }
}

export default ShowHide
