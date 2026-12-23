import { Routes, Route} from 'react-router-dom'
import Homepage from '../pages/Homepage'
import Products from '../pages/Products'
import About from '../pages/About'
import Registration from '../pages/Registration'
import Login from '../pages/Login'

export default function Content(){
    return (
        <main>
            <Routes>
                <Route path='/' element={<Homepage />}></Route>
                <Route path='/termekek' element={<Products />}></Route>
                <Route path='/kapcsolat' element={<About />}></Route>
                <Route path='/regisztracio' element={<Registration />}></Route>
                <Route path='/bejelentkezes' element={<Login />}></Route>
            </Routes>
        </main>
    )
}