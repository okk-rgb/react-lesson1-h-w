import img from '../../../src/assets/PSDNukJan_(12) 1.png'
import { CiSearch } from 'react-icons/ci'
import './banner.css'


const Banner = () => {
  return( 
    <div className="container">
      <div className="banner-wrapper">
        <div className="banner-wrapper-text">
          <h1>Get Your Best Cosmetic Products Here</h1>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>

          <div className="search">
            <input type="text" placeholder='Search...' />
            <div className='search-icons'>
              <CiSearch/>
            </div>
          </div>
          <button className='banner-text-btn'>Shop Now</button>
        </div>
        <div className="banner-wrapper-img">
          <img src={img} alt=""  className='img'/>
        </div>
      </div>
    </div>
  )
}

export default Banner