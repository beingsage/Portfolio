import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Credentials,
  Education,
  Experience,
  Highlights,
  Hero,
  Navbar,
  Research,
  Tech,
  Works,
  StarsCanvas,
} from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary'>
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
          <Navbar />
          <Hero />
        </div>
        <About />
        <Works />
        <Research />
        <Experience />
        <Tech />
        <Credentials />
        <Education />
        <Highlights />
        <div className='relative z-0'>
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
