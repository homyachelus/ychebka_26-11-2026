import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function MyRecordingPage () {
    const navigate = useNavigate();
    const {userdata} = useSelector((state) => state.userdata);
    const [myRecorders, setMyRecorders] = useState([]);

    async function getMyRecorders(recording_id_login) {
        try{
            console.log(recording_id_login);
            const result = await fetch('http://localhost:3000/getmyrecorders', {
                method: "POST",
                body: JSON.stringify({recording_id_login}),
                headers: {'Content-type': 'application/json'}
            })
            if (!result.ok) {
                console.log("записей нет")
                return
            }
            const data = await result.json()
            console.log(data)
            setMyRecorders(data)
            console.log(myRecorders)
        } catch (error) {
            console.log("ошибка вывода записи", error)
        }
    }
    
    async function getRecorders(recording_id_login) {
        try{
            const result = await fetch('http://localhost:3000/getmyrecorders', {
                method: "POST",
                body: JSON.stringify({recording_id_login}),
                headers: {'Content-type': 'application/json'}
            })
            if (!result.ok) {
                console.log("записей нет")
                return
            }
            const data = await result.json();
            console.log(data);
            setMyRecorders(data)
        } catch (error) {
            console.log("ошибка вывода записи", error)
        }
    }

    useEffect(() => {
        // getMyRecorders(userdata.id_user_data)
        getRecorders(userdata.id_user_data)
    }, [])

    return (
        <div>
            <h1>Мои записи</h1>
            <button onClick={() => navigate('/')}>Обратно</button>

            {myRecorders.map((mr) => (
                <div key={mr.id_recording} className="record">
                    <h3>{userdata.user_data_last_name} {userdata.user_data_name}</h3>
                    <p>Записан(а) на "{mr.direction_name}" {mr.recording_date.split("T")[0]}</p>
                </div>
            ))}
        </div>
    )
}

export default MyRecordingPage;