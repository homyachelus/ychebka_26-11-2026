import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {useDispatch, useSelector} from 'react-redux'
import {setUserData} from '../Redux/LoginSlice';

function LoginPage() {
    const navigate = useNavigate();

    const [tab, setTab] = useState(true);

    const [newNum, setNewNum] = useState('');
    const [newLogin, setNewLogin] = useState('');
    const [name, setName] = useState('');
    const [lastN, setLastN] = useState('');
    const [surn, setSurn] = useState('');

    const [num, setNum] = useState('');
    const [login, setLogin] = useState('');

    const dispatch = useDispatch();
    const {userdata} = useSelector((state) => state.userdata);

    async function register(user_data_phone, user_data_login, user_data_last_name, user_data_name, user_data_surname) {
        const result = await fetch("http://localhost:3000/register", {
            method: 'POST',
            body: JSON.stringify({user_data_phone, user_data_login, user_data_last_name, user_data_name, user_data_surname}),
            headers: {'Content-type': 'application/json'}
        })
        if (!result.ok) {
            alert("Перепроверьте данные")
            return;
        }
        alert("Вы успешно зарегистрировались! Войдите в аккаунт")
    }

    async function login_(user_data_phone, user_data_login) {
        const result = await fetch("http://localhost:3000/login", {
            method: 'POST',
            body: JSON.stringify({user_data_phone, user_data_login}),
            headers: {'Content-type': 'application/json'}
        })
        const data = await result.json();
        console.log(data);
        if (!result.ok) {
            alert("Перепроверьте данные")
            return;
        }
        dispatch(setUserData(data))
        console.log(userdata);
        navigate("/")
        alert("Вы успешно вошли в аккаунт")
    }

    return (
        <div>
            
            <button onClick={() => setTab(true)}>Регистрация</button>
            <button onClick={() => setTab(false)}>Вход в аккаунт</button>
            {tab ? <div>
                <h1>Регистрация</h1>
                <input value={newNum} onChange={(e) => setNewNum(e.target.value)} placeholder="Номер телефона"/> <br/>
                <input value={newLogin} onChange={(e) => setNewLogin(e.target.value)} placeholder="Ваш логин"/> <br/><br/>

                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Фамилия"/><br/>
                <input value={lastN} onChange={(e) => setLastN(e.target.value)} placeholder="Имя"/><br/>
                <input value={surn} onChange={(e) => setSurn(e.target.value)} placeholder="Отчество"/><br/><br/>

                <button onClick={() => register(newNum, newLogin, name, lastN, surn)}>Отправить</button>
            </div> : <div>
                <h1>Вход в аккаунт</h1>

                <input value={num} onChange={(e) => setNum(e.target.value)} placeholder="Номер телефона"/> <br/>
                <input value={login} onChange={(e) => setLogin(e.target.value)} placeholder="Ваш логин"/><br/><br/>
            
                <button onClick={() => login_(num, login)}>Отправить</button>
            </div>}
            <button onClick={() => navigate('/')}>Обратно</button>
        </div>
    )
}

export default LoginPage;