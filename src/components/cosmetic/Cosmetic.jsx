import CImg from '.../../../src/assets/cosmetic-img.png'
import { FaStar } from 'react-icons/fa'
import './Cosmetic.css'

const  Cosmetic = () => {
  return(
    <div className="container">
      <div className="cosmetic-wrapper">
        <div className="wrapper-img">
          <img src={CImg} alt="" />
        </div>
        <div className="wrapper-text">
          <h3>Amazing Cosmetic</h3>
          <div className="c-icons">
            <FaStar className='star1' />
            <FaStar className='star1' />
            <FaStar className='star1' />
            <FaStar className='star1' />
            <FaStar className='star1' />
          </div>
          <p className='c-p1'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>

          <p className='c-p2'>Rusmin Islam</p>
          <p className='c-p3'>Designer</p>
        </div>
      </div>
    </div>
  )
}

export default Cosmetic