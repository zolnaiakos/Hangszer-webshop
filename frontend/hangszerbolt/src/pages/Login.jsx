import { useState } from "react"

const BASE_URL = 'http://localhost:3000/login'

export default function Login(){
    const [formData, setFormData] = useState({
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
                body: JSON.stringify({"email": formData.email, "password": formData.password})
            })
            .then(response => response.json())
                .then(data => {
                    console.log('Sikeres bejelentkezés rögzítés:', data);
                })
                .catch(error => {
                    console.error('Hiba történt a bejelentkezési adatok rögzítése során:', error);
                });
        }
    
    return (
        <div className="reg-and-log-forms">
            <h1>Bejelentkezés</h1>
            <p>Bejelentkezés már regisztrált felhasználói fiókba</p>

            <form action="">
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
                <div className="button-row form-button">
                    <button className="btn btn-success" type="submit" onClick={handleSubmit}>Bejelentkezem</button>
                </div>
            </form>
        </div>
    )
}