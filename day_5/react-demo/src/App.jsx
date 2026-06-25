import Header from './Header.jsx'
import Banner from './Banner.jsx'
import Description from './Description.jsx'
import Product from './Product.jsx'
import productimg from './assets/apj2.jpg'
import productimg1 from './assets/apj1.jpg'
import productimg2 from './assets/apj.jpg'
import Map from './Map.jsx'

function App() {

  return (
    <>
       <Header />
       <Banner />
       <Description />
       <Product url ={productimg} title="E-Book" price="Rs.2000"/>
       <Product url ={productimg1} title="Paper Bag" price="Rs.2000"/>
       <Product url ={productimg2} title="Complete Edition" price="Rs.2000"/>
    </>
  )
}

export default App
