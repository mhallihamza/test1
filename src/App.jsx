import image from '/back2.png'
import image2 from '/link.png'
import image3 from '/back3.png'
import './App.css'

function App() {

  return (
    <div className='h-screen'>
     <div className='h-full flex flex-col bg-orange-200'>
        <img src={image} className='w-full h-2/3'></img>
        <div className='h-1/3 relative'>
          <img src={image3} className='w-full h-full absolute'></img>
          <a href='https://singingfiles.com/show.php?l=0&u=2469268&id=72905' className='absolute left-1/2 -translate-x-1/2 w-64 md:w-120 lg:w-150'><img className='h-18 md:h-24 w-full' src={image2}></img></a>
        </div>
      </div>
    </div>
  )
}

export default App
