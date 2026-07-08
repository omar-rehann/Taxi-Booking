import Header from "../_components/Header"
import History from "../_components/history"
import Footer from "../_components/footer"
export const metadata = {
  title: "History",
  description: "A brief and engaging description of your history page",
  openGraph: {
    title: "History",
    description: "A brief and engaging description of your history page",
    locale: "en_US",
    type: "website",
  },
}
function Historypage(){
    return(
        <>
        <Header/>
        <History/>
        <Footer/>
        </>
    )

}
export default Historypage