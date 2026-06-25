import "./Banner.css"
import bannerimg from "./assets/apj.jpg"
function Banner() {
  return (
    <div className="banner-img">
        <img src={bannerimg} alt ="Banner Image"></img>
    </div>
  )
}

export default Banner