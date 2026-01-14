import { FaBars, FaUser } from 'react-icons/fa'
import { IoIosCart } from 'react-icons/io'
import './Header.css'

const Header = () => {
  return (
    <div className="container">
      <div className="site-header">
        <h2>Logo</h2>

        <nav className='site-header-nav'>
          <ul className='header-list'>
            <li>
              <a href="">Home</a>
            </li>
            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Services</a>
            </li>
            <li>
              <a href="">Contact us</a>
            </li>
          </ul>
        </nav>
        <div className="icons">
          <FaUser/>
          <IoIosCart/>
          <FaBars/>
        </div>
      </div>
    </div>
  )
}


export default Header