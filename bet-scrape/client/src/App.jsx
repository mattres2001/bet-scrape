import React from 'react'
import Feed from './pages/Feed'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <Routes>
      <Route index element={<Feed/>}>
      </Route>
    </Routes>
  )
}

export default App
