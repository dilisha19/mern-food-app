import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import UserRegister from '../pages/UserRegister'
import UserLogin from '../pages/UserLogin'
import PartnerRegister from '../pages/PartnerRegister'
import PartnerLogin from '../pages/PartnerLogin'
import CreateFood from '../pages/CreateFood'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/user/register" element={<UserRegister />} />
      <Route path="/user/login" element={<UserLogin />} />
      <Route path="/food-partner/register" element={<PartnerRegister />} />
      <Route path="/food-partner/login" element={<PartnerLogin />} />
      <Route path="/partner/create-food" element={<CreateFood />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default AppRoutes