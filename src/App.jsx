import { useState } from 'react'
import './App.css'

import Header from './components/Header/Header'
import Banner from './components/Banner/Banner'
import DisplayRow from './components/displayRow/DisplayRow'
import Footer from './Footer/footer'

function App() {

  return (
    <>
      <Header />
      <Banner/>
      <DisplayRow/>
      <Footer/>
    </>
  )
}

export default App
