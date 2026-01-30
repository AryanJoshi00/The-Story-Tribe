import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import ComingSoon from './pages/ComingSoon'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<ComingSoon />} />
        <Route path="youtube" element={<ComingSoon />} />
        <Route path="instagram" element={<ComingSoon />} />
        <Route path="books" element={<ComingSoon />} />
        <Route path="public-speaking" element={<ComingSoon />} />
        <Route path="contact" element={<ComingSoon />} />
        <Route path="about" element={<ComingSoon />} />
      </Route>
    </Routes>
  )
}
