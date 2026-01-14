import CompImg from '../../assets/Companies-img.png'
import './Companies.css'



const Companies = () => {
  return(
    <div className="container">
      <div className="companies-wrapper">
        <img src={CompImg} alt="" />
      </div>
    </div>
  )
}

export default Companies