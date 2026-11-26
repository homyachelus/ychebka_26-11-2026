import { Route, Routes } from 'react-router-dom'
import './App.css'
import SchedulePage from './Pages/SchedulePage'
import LoginPage from './Pages/LoginPage'
import RecorderPage from './Pages/RecorderPage'
import WorkoutPage from './Pages/WorkoutsPage'

function App() {

  return (
    <Routes>
      <Route path='/' element={<SchedulePage/>}/>
      <Route path='/login' element={<LoginPage/>}/>
      <Route path='/records' element={<RecorderPage/>}/>
      <Route path='/workouts' element={<WorkoutPage/>}/>
    </Routes>
  )
}

export default App
