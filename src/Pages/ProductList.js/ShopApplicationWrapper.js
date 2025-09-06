import React from 'react'
import Navigation from '../../Components/Navigation/Navigation'
import { Outlet } from 'react-router-dom'
// bcoz i want ki navigation each pg pr present pr ho
const ShopApplicationWrapper = () => {
  return (
    <div>
        <Navigation/>
        <Outlet/>
    </div>
  )
}

export default ShopApplicationWrapper