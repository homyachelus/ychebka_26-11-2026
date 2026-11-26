import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {useSelector} from 'react-redux'

function RecorderPage() {

    const [recorders, setRecorders] = useState([]);

    const navigate = useNavigate();

    const {userdata} = useSelector((state) => state.userdata)

    async function getRecorders() {
        const result = await fetch('http://localhost:3000/getrecorders')
        if (!result.ok) {
            console.log("записей нет")
            return
        }
        const data = await result.json();
        console.log(data);
        setRecorders(data)
    }

    useEffect(() => {
        getRecorders();
    }, [])

    async function changeStatus(id_recording) {
        try{
            await fetch('http://localhost:3000/updatestatus', {
                method: 'PUT',
                body: JSON.stringify({id_recording}),
                headers: {'Content-type': 'application/json'}
            })
            getRecorders()
        } catch(error) {
            console.log(error)
        }
    }

    return (
        <div>
            <h1>Записи на тренировки</h1>

            <h2>{userdata.user_data_login}</h2>
            <p>{userdata.user_data_last_name} {userdata.user_data_name} {userdata.user_data_surname}</p>

            <button onClick={() => navigate('/')}>Обратно</button>
            {recorders.map((rec) => (
                <div key={rec.id_recording} className="record">
                    <h3>{rec.user_data_last_name} {rec.user_data_name}</h3>
                    <p>Записан(а) на "{rec.direction_name}" {rec.recording_date.split("T")[0]}</p>

                    {rec.recording_status_name == "Отменена" ? <div>
                        <b>Запись ОТМЕНЕНА</b>
                        <button onClick={() => changeStatus(rec.id_recording)}>Изменить</button>
                    </div> : <button onClick={() => changeStatus(rec.id_recording)}>Отменить запись</button>}
                </div>
            ))}

        </div>
    )
}

export default RecorderPage;