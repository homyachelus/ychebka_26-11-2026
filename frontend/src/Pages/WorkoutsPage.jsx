import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {useSelector} from 'react-redux'

function WorkoutsPage() {
    const navigate = useNavigate()
    const [dir, setDir] = useState([]);
    const [dirv, setDirV] = useState(1);

    const [train, setTrain] = useState([]);
    const [trainv, setTrainV] = useState(1);

    async function getTrainer() {
        try {
            const result = await fetch('http://localhost:3000/gettrainer')
            if (!result.ok) {
                console.log('не ок')
                return
            }
            const data = await result.json();
            console.log(data)
            setTrain(data)
        } catch (error) {
            console.log(error)
        }
    }

    async function getDir() {
        try {
            const result = await fetch('http://localhost:3000/getdirection')
            if (!result.ok) {
                console.log('не ок')
                return
            }
            const data = await result.json();
            console.log(data)
            setDir(data)
        } catch (error) {
            console.log(error)
        }
    }

    const [hall, setHall] = useState([]);
    const [hallv, setHallV] = useState(1);

    async function getHall() {
        try {
            const result = await fetch('http://localhost:3000/gethall')
            if (!result.ok) {
                console.log('не ок')
                return
            }
            const data = await result.json();
            console.log(data)
            setHall(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getDir();
        getTrainer();
        getHall();
    }, [])

    const [datetime, setDateTime] = useState();
    const [minutes, setMinutes] = useState();
    const [members, setMembers] = useState();
    const [price, setPrice] = useState();

    async function addWorkout(schedule_id_direction, schedule_id_login, schedule_id_hall, date_time, schedule_minutes, schedule_max_members, schedule_price) {
        try {
            const schedule_date_time = date_time.replace('T', ' ') 
            console.log(schedule_id_direction, schedule_id_login, schedule_id_hall, schedule_date_time, schedule_minutes, schedule_max_members, schedule_price)
            const result = await fetch('http://localhost:3000/addworkout', {
                method: "POST",
                body: JSON.stringify({
                    schedule_id_direction, schedule_id_login, schedule_id_hall, schedule_date_time, schedule_minutes, schedule_max_members, schedule_price
                }),
                headers: {'Content-type': 'application/json'}
            })
            if (!result.ok) {
                alert('Не удалось добавить тренировку')
                return
            }
            alert('Вы успешно добавили тренировку')
        } catch (error) {
            console.log(error)
        }
    }

    const {userdata} = useSelector((state) => state.userdata)

    return (
        <div>
            <h1>Добавить тренеровку</h1>

            <h2>{userdata.user_data_login}</h2>
            <p>{userdata.user_data_last_name} {userdata.user_data_name} {userdata.user_data_surname}</p>

            <button onClick={() => navigate('/')}>Обратно</button><br/>

            <div className="workout">
                <p>* Выберите тренировку</p>

                <select value={dirv} onChange={(e) => setDirV(e.target.value)}>
                    {dir.map((d) => (
                        <option key={d.id_direction} value={d.id_direction}>{d.direction_name}</option>
                    ))}
                </select> <br/>

                <p>* Выберите тренера</p>

                <select value={trainv} onChange={(e) => setTrainV(e.target.value)}>
                    {train.map((d) => (
                        <option key={d.id_user_data} value={d.id_user_data}>{d.user_data_last_name} {d.user_data_name} {d.user_data_surname}</option>
                    ))}
                </select><br/>

                <p>* Выберите зал</p>

                <select value={hallv} onChange={(e) => setHallV(e.target.value)}> 
                    {hall.map((d) => (
                        <option key={d.id_hall} value={d.id_hall}>{d.hall_name}</option>
                    ))}
                </select><br/>

                <p>* Напишите дату и время проведения тренировки</p>

                <input value={datetime} onChange={(e) => setDateTime(e.target.value)} type="datetime-local" />

                <p>* Сколько минут будет идти тренировка</p>

                <input value={minutes} onChange={(e) => setMinutes(e.target.value)} type="number" placeholder="Минуты.." />

                <p>* Какое максимальное количество участников</p>

                <input value={members} onChange={(e) => setMembers(e.target.value)} type="number" placeholder="Участники.." />

                <p>* Цена одной тренировки</p>

                <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" placeholder="Цена.." /> <br/><br/>

                <button onClick={() => addWorkout(dirv, trainv, hallv, datetime, minutes, members, price)}>Отправить</button>
            </div>
        </div>    
    )
}

export default WorkoutsPage;