import { useState } from 'react'

import './App.css'
import Header from './components/Header/Header'
import SubHeader from './components/SubHeader/SubHeader'

function App() {
  const[activeTab,setActiveTab]=useState("home");
  const [searchData,setSearchData]=useState({
    location:"serach Destination",
    guests:"Add Guests",
    date:"Add Dates",
    service:"Add Services"
  });

  const updateSearch=((field,value)=>{
    setSearchData(prev=>({
       ...prev,
      [field]: value
    })
      
    )

  })

  return (
    <>
    <Header activeTab={activeTab} setActiveTab={setActiveTab} updateSearch={updateSearch} />
    <SubHeader activeTab={activeTab}
    searchData={searchData}
    
    updateSearch={updateSearch}/>
      </>
  )
}

export default App
