import { useState } from "react"
import { NavLink } from "react-router-dom"

const BASE_URL = 'http://localhost:3000/register'

export default function Registration(){
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        const {name, value} = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }))
    }
    async function handleSubmit(e){
        e.preventDefault();
        await fetch(BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({"username": formData.username, "email": formData.email, "password": formData.password})
        })
        .then(response => response.json())
            .then(data => {
                console.log('Sikeres regisztráció rögzítés:', data);
            })
            .catch(error => {
                console.error('Hiba történt a regisztrációs adatok rögzítése során:', error);
            });
    }
    
    return (
        <div className="reg-and-log-forms">
            <h1>Regisztráció</h1>
            <p>Új felhasználó regisztrálása</p>

            <form action="">
                <div className="form-row">
                    <div className="label-col">Felhasználónév:</div>
                    <div className="input-col">
                        <input type="text" name="username" value={formData.username} onChange={handleChange}/>
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Email cím:</div>
                    <div className="input-col">
                        <input type="text" name="email" value={formData.email} onChange={handleChange}/>
                    </div>
                </div>
                <div className="form-row">
                    <div className="label-col">Jelszó:</div>
                    <div className="input-col">
                        <input type="password" name="password" value={formData.password} onChange={handleChange}/>
                    </div>
                </div>
                <p className="link-to-page"><NavLink to="/bejelentkezes" className="link-info">Már van fiókom</NavLink></p>
                <div className="button-row form-button">
                    <button className="btn btn-success" type="submit" onClick={handleSubmit}>Regisztrálok</button>
                </div>
            </form>
        </div>
    )
}