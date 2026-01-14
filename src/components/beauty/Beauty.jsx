import BImg from '.../../../src/assets/beauty-img.png'
import './Beauty.css'

const Beauty = () => {
  return(
    <div className="container">
      <div className="beauty-wrapper">
        <div className="beauty-wrapper-text">
          <h3>The Perfect Beauty Of You</h3>
          <p className='p1'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          <p className='p2'>It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          <button className='wrapper-text-btn'>Shop Now</button>
        </div>
        <div className="beauty-wrapper-img">
          <img src={BImg} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Beauty