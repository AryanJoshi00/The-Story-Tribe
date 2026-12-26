import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import YouTube from './pages/YouTube'
import Instagram from './pages/Instagram'
import ComingSoon from './pages/ComingSoon'
import Contact from './pages/Contact'
import WorkshopsPage from './pages/WorkshopsPage'
import About from './pages/About'
import Books from './pages/Books'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<ComingSoon />} />
        <Route path="workshops" element={<WorkshopsPage />} />
        <Route path="youtube" element={<YouTube />} />
        <Route path="instagram" element={<Instagram />} />
        <Route path="books" element={<Books />} />
        <Route path="public-speaking" element={<ComingSoon />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
