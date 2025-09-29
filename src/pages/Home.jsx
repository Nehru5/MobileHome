import Footer from "../components/Footer";
import Nav from "../components/Nav";
import "../styles/global.css"
const Home = ()=>{
  return(
    <>
    <Nav/>
    <h1>Welcome.....</h1>
    <div className="container">
      <img src="https://img.pikbest.com/origin/06/63/98/19qpIkbEsTkzP.jpg!w700wp" alt="" />

      <div className="mobiles">
        <img src="https://images.ctfassets.net/wcfotm6rrl7u/7ugVVMo7l8gzokeYNYzZCd/65307b5a597e68c942ccf2fe13c1e398/nokia-G42_5G-so_grey-front_back-int.png" alt="" />
        <img src="https://m.media-amazon.com/images/I/61b6Sy7Z8qL._UF894,1000_QL80_.jpg" alt="" />
        <img src="https://www.designinfo.in/wp-content/uploads/2024/09/Google-Pixel-9-Pro-Fold-5G-256GB-Obsidian-15.webp" alt="" />
      </div>
    </div>
    <Footer/>
    </>
  )
}
export default Home;