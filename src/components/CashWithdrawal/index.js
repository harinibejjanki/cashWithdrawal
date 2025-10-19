// Write your code here
import {Component} from 'react'
import DenominationItem from '../DenominationItem'
import './index.css'

class CashWithdrawal extends Component {
  state = {balance: 2000}

  onWithdraw = value => {
    this.setState(prevState => ({
      balance: prevState.balance - value,
    }))
  }

  render() {
    const {balance} = this.state
    const {denominationsList} = this.props
    return (
      <div className="app-container">
        <div className="withdraw-card">
          <div className="profile-section">
            <p className="profile-icon">S</p>
            <h1 className="username">Sarah Williams</h1>
          </div>
          <div className="balance-section">
            <p className="balance-label">Your Balance</p>
            <p className="balance-amount">
              {balance}
              <br />
              <span className="balance-currency">In Rupees</span>
            </p>
          </div>
          <div className="withdraw-section">
            <p className="withdraw-heading">Withdraw</p>
            <p className="withdraw-subtitle">CHOOSE SUM (IN RUPEES)</p>
            <ul className="denomination-list">
              {denominationsList.map(eachItem => (
                <DenominationItem
                  key={eachItem.id}
                  denomination={eachItem}
                  onWithdraw={this.onWithdraw}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default CashWithdrawal
