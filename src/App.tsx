import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import About from './pages/About'
import GetStarted from './pages/GetStarted'
import Login from './pages/Login'
import Terms from './pages/legal/Terms'
import Privacy from './pages/legal/Privacy'
import Cookies from './pages/legal/Cookies'
import TrustCenter from './pages/solutions/TrustCenter'
import ComplianceAutomation from './pages/solutions/ComplianceAutomation'
import VendorRisk from './pages/solutions/VendorRisk'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="features" element={<Features />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="about" element={<About />} />
        <Route path="get-started" element={<GetStarted />} />
        <Route path="login" element={<Login />} />
        <Route path="legal/terms" element={<Terms />} />
        <Route path="legal/privacy" element={<Privacy />} />
        <Route path="legal/cookies" element={<Cookies />} />
        <Route path="solutions/trust-center" element={<TrustCenter />} />
        <Route path="solutions/compliance-automation" element={<ComplianceAutomation />} />
        <Route path="solutions/vendor-risk" element={<VendorRisk />} />
      </Route>
    </Routes>
  )
}

export default App
