import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {setSchedule} from './../Redux/ScheduleSlice'
import {logout} from '../Redux/LoginSlice';

function SchedulePage() {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {userdata} = useSelector((state) => state.userdata);
    const {schedule} = useSelector((state) => state.schedule)

    async function getSchedule() {
        try{
            const result = await fetch('http://localhost:3000/getschedule')
            if (!result.ok) {
                console.log("расписания нет")
                return
            }
            const data = await result.json()

            console.log(data)
            dispatch(setSchedule(data))
        } catch (error) {
            console.log("ошибка вывода расписания", error)
        }
    }

    async function record(recording_id_workout, recording_id_login) {
        try {
            console.log(recording_id_workout, recording_id_login)
            if (!recording_id_login) alert('Войдите в аккаунт')
            const recording_date = new Date().toISOString().split('T')[0]
            console.log(recording_id_workout, recording_id_login, recording_date);
            const result  = await fetch("http://localhost:3000/recording", {
                method: "POST",
                body: JSON.stringify({recording_id_workout, recording_id_login, recording_date}),
                headers: {'Content-type': 'application/json'}
            }) 
            if (!result.ok) {
                alert("Вы уже записывались на эту запись")
                return
            }
            alert('Успешная запись')
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getSchedule()
    }, [])

    return (
        <div>
            <h1>Раписание тренировок</h1>
            {userdata ? <div>
                <h2>{userdata.user_data_login}</h2>
                <p>{userdata.user_data_last_name} {userdata.user_data_name} {userdata.user_data_surname}</p>

                <div className="buttons">
                    <button onClick={() => dispatch(logout())}>Выйти из аккаунта</button>
                    {!userdata.user_data_login.includes("manager") || !userdata.user_data_login.includes("admin") ? <div className="buttons">
                        <button onClick={() => navigate('/myrecorders')}>Посмотреть мои записи</button>
                    </div> : <div></div>}
                    {userdata.user_data_login.includes("manager") || userdata.user_data_login.includes("admin") ? <div className="buttons">
                        <button onClick={() => navigate('/records')}>Посмотреть записи</button>
                    </div> : <div></div>}
                    {userdata.user_data_login.includes("admin") ? <div className="buttons">
                        <button onClick={() => navigate('/workouts')}>Добавить тренировку</button>
                    </div> : <div></div>}
                </div>
            </div> : <div>
                <button onClick={() => navigate("/login")}>Войти в аккаунт</button>
            </div>}
            {schedule.map((d) => (
                <div key={d.id_schedule} className="trains">
                    <h3>{d.direction_name}</h3>
                    <p>Тренер - {d.user_data_last_name} {d.user_data_name} {d.user_data_surname}, {d.hall_name} </p>
                    <p>Занятие будет проходить {d.schedule_date_time.split(' ')[0]} в {d.schedule_date_time.replace(/\s+/g, ' ').split(' ')[1]}, по времени {d.schedule_minutes} минут</p>
                    <br/><p>Цена: <b>{d.schedule_price}</b></p>
                    {userdata?.user_data_login?.includes('manager') || userdata?.user_data_login?.includes("admin") || !userdata ? <div></div> :<button onClick={() => record(d.id_schedule, userdata.id_user_data)}>Записаться</button>}
                </div>
            ))}
        </div>
    )
}

export default SchedulePage;