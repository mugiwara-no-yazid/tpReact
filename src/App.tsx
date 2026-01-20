import './App.css'
import Profilcard from './ProfilCard/Profilcard'
import EditProfil from './ProfilEdit/EditProfil.component'

function App() {
   return (
    <>
      <Profilcard name="Dexter Morgan" address="San Fransisco, CA" city="Chicago" email="Valtest@gmail.com" image="src/assets/jabber ♡.jfif" state="USA" country ="los angeles" phone ="01548107295" ></Profilcard>
      {/*<Profilcard name="Marshall D Teach" address="Shade Port, EB" city="East Blue" email="marshallDteach@gmail.com" image="src/assets/Sheikh Gol D_ Roger.jfif" state="USA" country ="los angeles" phone ="01548107295"></Profilcard>
      <Profilcard name="Edward Newgate" address="Sphynx Island, NB" city="North Blue" email="edwardnewgate@gmail.com" image="src/assets/yumeko jabami.jfif" state="USA" country ="los angeles" phone ="01548107295"></Profilcard> */}
      <EditProfil></EditProfil>
    </>
  )
}

export default App
