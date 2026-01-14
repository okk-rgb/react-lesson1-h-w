import card1Img from '.../../../src/assets/product-card1-img.png'
import card2Img from '.../../../src/assets/product-card2-img.png'
import './Product.css'


const Product = () => {
  return(
    <div className="container">
      <div className="product-wrapper">
        <div className="product-text-link-wrapper">
        <div className="product-wrapper-text">
          <h3>Our Porular Product</h3>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
        </div>
        <div className="product-wrapper-link">
          <a href="">Discover Our Products  </a>
        </div>
        </div>
        <div className="product-wrapper-cards">
          <div className="product-card1">
            <img src={card1Img} alt="" />
            <h3>Cosmetic products</h3>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
            <button className='card1-btn1'>Buy Now</button>
            <button className='card1-btn2'>Add To Cart</button>
            <span>$120</span>
          </div>
          <div className="product-card2">
            <img src={card2Img} alt="" />
            <h3>Cosmetic products</h3>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
            <button className='card2-btn1'>Buy Now</button>
            <button className='card2-btn2'>Add To Cart</button>
            <span>$120</span>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Product