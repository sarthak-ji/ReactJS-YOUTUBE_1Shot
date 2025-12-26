import User from '../Components/User'
import About from '../Components/About'
import Home from '../Components/Home'
import { Routes, Route } from 'react-router-dom';
import UserDetail from '../Components/UserDetail';

const Routing = () => {
  return (
    <Routes>
          <Route path = "/" element = {<Home />} />
          <Route path = "/user" element = {<User />} />
          {/* Dynamic Routing... */}
          <Route path = "/user/:name" element = {<UserDetail />} />
          <Route path = "/about" element = {<About />} />
    </Routes>
  )
}

export default Routing
