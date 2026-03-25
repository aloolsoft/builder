// import Banner from "../blocks/Banner";
import MainFooter from "./MainFooter"
import MainNavbar from "./MainNavbar"
import { Toaster } from 'react-hot-toast';

// import PrimaryNavbar from "./PrimaryNavbar"
// import Footer from "./Footer"

export default  function Layout({ children }: { children: React.ReactNode }) {
  return (

    <div>

    
    <div className="min-h-screen flex flex-col">
      {/* <Banner message="This is a test banner" /> */}
      <MainNavbar />
      {/* <PrimaryNavbar /> */}
      
      <main className="grow ">{children}</main>
      {/* <Footer /> */}
      <MainFooter />
      <Toaster position="top-right"/>
      
    </div>
    </div>

  )
}


