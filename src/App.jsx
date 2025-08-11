import './App.css'
import LeftSidebar from './components/leftSidebar/leftSidebar'
import MainFeed from './components/mainFeed/mainFeed'
import RightSidebar from './components/rightSidebar/rightSidebar'

function App() {

  return (
    <>
    <div className='container'>
      <LeftSidebar />
      <MainFeed />
      <RightSidebar />
    </div>
    </>
  )
}

export default App
