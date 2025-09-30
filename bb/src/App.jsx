// import React from 'react';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import HowItWorks from './components/HowItWorks';
// import Pricing from './components/Pricing';
// import About from './components/About';
// import FAQ from './components/FAQ';
// import Contact from './components/Contact';
// // import Dashboard from './components/Dashboard';
// // import Terms from './components/Terms';
// // import Privacy from './components/Privacy';
// // import Disclaimer from './components/Disclaimer';
// import Footer from './components/Footer';
// import Testimonials from './components/Testimonials';
// import { Helmet } from 'react-helmet';
// import './index.css';
// import { Router } from 'lucide-react';
// // import Authentication from './components/Authentication';
// function App() {
//   return (
//      <div className="min-h-screen bg-gray-900 text-gray-100">
//     //   <Helmet>
//     //     <title>BullByte - Invest Smarter</title>
//     //     <meta name="description" content="BullByte - Your gateway to smart stock investments." />
//     //   </Helmet>
//     //   <Header />
//     //   <Hero />
//     //   <HowItWorks />
//     //   <Pricing />
//     //   <About />
//     //   <Testimonials />
//     //   <FAQ />
//     //   <Contact />
//     //   {/*
//     //   <Dashboard />
//     //   <Terms />
//     //   <Privacy />
//     //   <Disclaimer />
//     //   */}
//     //   <Footer />
//     //   {/* <Router>
//     //     <Route path="/authnetication" component={<Authentication/>} />
//     //   </Router> */}
//     </div>
//   );
// }

// export default App;
import React from 'react'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes  } from 'react-router-dom'
import Header from './components/Header'
import Authentication from './components/Authentication'
const App = () => {
  return (
    
    <div>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Home/>} />
        <Route path='/auth' element={<Authentication/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
