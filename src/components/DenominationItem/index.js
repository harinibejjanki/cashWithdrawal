// Write your code here
import './index.css'

const DenominationItem = props => {
  const {denomination, onWithdraw} = props
  const {value} = denomination

  const handleClick = () => {
    onWithdraw(value)
  }

  return (
    <li>
      <button
        type="button"
        className="denomination-button"
        onClick={handleClick}
      >
        {value}
      </button>
    </li>
  )
}

export default DenominationItem
