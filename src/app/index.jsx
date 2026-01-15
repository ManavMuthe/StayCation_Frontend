import React from 'react'
import Home from './home'
import Header from '@/components/layouts/header.layout'
import Footer from '@/components/layouts/footer.layout'
import TrendingDestination from './home/trending-destination'

function App() {
  return (
    <div>
        <Header />
        <Home />
        <Footer />
    </div>
  )
}

export default App