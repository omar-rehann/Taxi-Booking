import Header from "../_components/Header"
import Mapping from "../_components/mapping"
import Footer from "../_components/footer"
export const metadata = {
  title: "Home Page",
  description: "A brief and engaging description of your homepage",
  openGraph: {
    title: "Home Page",
    description: "A brief and engaging description of your homepage",
    siteName: "Your Site Name",
    type: "website",
  },
}
function Homepage(){
    return(
        <>
        <Header/>
        <Mapping/>
        <Footer/>
        </>
    )
}
export default Homepage