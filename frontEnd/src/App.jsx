import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import CreatePost from './Pages/createPost'
import Feed from './Pages/Feed'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/create-post' element={<CreatePost/>}></Route>
        <Route path='/feed' element={<Feed/>}></Route>
      </Routes>
    </Router>

  )
}

export default App
