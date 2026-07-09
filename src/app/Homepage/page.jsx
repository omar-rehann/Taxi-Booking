import Header from "../_components/Header";
import Footer from "../_components/footer";
import MapWrapper from "../_components/MapWrapper";

export const metadata = {
  title: "Home Page",
  description: "A brief and engaging description of your homepage",
  openGraph: {
    title: "Home Page",
    description: "A brief and engaging description of your homepage",
    siteName: "Your Site Name",
    type: "website",
  },
};

function Homepage() {
  return (
    <>
      <Header />
      <MapWrapper />
      <Footer />
    </>
  );
}

export default Homepage;