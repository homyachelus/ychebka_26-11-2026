import cors from 'cors';
import mysql from 'mysql2';
import express from 'express';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

const connection = mysql.createConnection({
    host: process.env.HOST,
    port: process.env.PORT,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
}).promise();

app.get("/getschedule", async(req, res) => {
    try{
        const [result] = await connection.query(`
            SELECT 
                s.id_schedule,
                d.direction_name,
                u.user_data_last_name,
                u.user_data_name,
                u.user_data_surname,
                h.hall_name,
                DATE_FORMAT(s.schedule_date_time, '%d.%m.%Y  %k:%i') as schedule_date_time,
                s.schedule_minutes,
                s.schedule_price
            FROM schedule s 
            join direction d on s.schedule_id_direction = d.id_direction
            join user_data u on s.schedule_id_login = u.id_user_data
            join hall h on s.schedule_id_hall = h.id_hall; 
        `)
        if(result.length == 0) {
            return res.status(500).json("расписания нет")
        }
        return res.status(200).json(result);
    } catch(error) {
        res.status(500).json(error)
        console.log("ошибка в расписании :",error)
    } 
})

app.post("/register", async(req,res) => {
    try {
        const {user_data_phone, user_data_login, user_data_last_name, user_data_name, user_data_surname} = req.body;
        const [logins] = await connection.query(`
            SELECT user_data_login FROM user_data where user_data_login = ?;    
        `, [user_data_login]);
        if (logins.length != 0) {
            return res.status(400).json("такой логин уже существует")
        }
        await connection.query(`
            insert into user_data (user_data_login, user_data_last_name, user_data_name, user_data_surname, user_data_id_role, user_data_phone) 
            value (?, ?, ?, ?, ?, ?);  
        `, [user_data_login, user_data_last_name, user_data_name, user_data_surname, 4, user_data_phone])
        
        res.sendStatus(200).json("успешая регистрация")
    } catch (error) {
        res.status(500).json(error)
        console.log("ошибка в регистрации :", error)
    }
})

app.post("/login", async(req, res) => {
    try {
        const {user_data_phone, user_data_login} = req.body;
        
        const [logins] = await connection.query(`
            SELECT user_data_login FROM user_data where user_data_login = ?;    
        `, [user_data_login]);

        if (logins.length == 0) {
            return res.status(400).json("такого логина не существует")
        }

        const [phons] = await connection.query(`
            SELECT user_data_phone FROM user_data where user_data_phone = ?;    
        `, [user_data_phone]);

        if (phons.length == 0) {
            return res.status(400).json("такого телефона не существует")
        }

        const [result] = await connection.query(`
            SELECT * FROM user_data where user_data_login = ? and user_data_phone = ?   
        `, [user_data_login, user_data_phone])
        console.log(result[0])
        return res.status(200).json(result[0])
    } catch(error) {
        console.log("ошибка во входе :", error)
    } 
})

app.post('/recording', async(req,res) => {
    try{
        const {recording_id_workout, recording_id_login, recording_date} = req.body;
        const [logins] = await connection.query('SELECT recording_id_login FROM recording');
        const [workout] = await connection.query('select recording_id_workout from recording')
        if(logins.length == 0) {return res.status(500).json('логины не вывелись')}
        if(workout.length == 0) {return res.status(500).json('занятия не вывелись')}
        const [isRecord] = await connection.query('SELECT recording_id_workout, recording_id_login FROM recording where recording_id_workout = ? and recording_id_login = ?;', [recording_id_workout, recording_id_login])
        if (isRecord.length != 0) {
            return res.status(400).json('вы уже записывались на эту запись')
        }
        await connection.query(`
            insert into recording (recording_id_workout, recording_id_login, recording_date, recording_id_status)
            value (?, ?, ?, ?)
        `, [recording_id_workout, recording_id_login, recording_date, 1])
        return res.status(200).json("удачная запись")
    } catch(error) {
        res.status(500).json('ошибка записи')
        console.log("ошибка записи: ", error)
    }
})

app.get("/getrecorders", async(req, res) => {
    try{
        const [result] = await connection.query(`
            SELECT 
                r.id_recording,
                sh.schedule_id_direction,
                r.recording_id_login,
                u.user_data_last_name,
                u.user_data_name,
                r.recording_date,
                s.recording_status_name,
                d.direction_name
            FROM recording r
            join schedule sh on r.recording_id_workout = sh.id_schedule
            join user_data u on r.recording_id_login = u.id_user_data
            join recording_status s on r.recording_id_status = s.id_recording_status
            join direction d on sh.schedule_id_direction = d.id_direction
        `)
        if(result.length == 0) {
            return res.status(500).json("записей нет")
        }
        return res.status(200).json(result);
    } catch(error) {
        res.status(500).json(error)
        console.log("ошибка в записяъ :",error)
    } 
})

app.post('/addworkout', async (req, res) => {
    try {
        const {schedule_id_direction, schedule_id_login, schedule_id_hall, schedule_date_time, schedule_minutes, schedule_max_members, schedule_price} = req.body;
        await connection.query(`
            insert into schedule (schedule_id_direction, schedule_id_login, schedule_id_hall, schedule_date_time, schedule_minutes, schedule_max_members, schedule_price) 
            value (?, ?, ?, ?, ?, ?, ?)
        `, [schedule_id_direction, schedule_id_login, schedule_id_hall, schedule_date_time, schedule_minutes, schedule_max_members, schedule_price])
        res.status(200).json('успешно доабвилось')    
    } catch (error) {
        res.status(500).json()
        console.log(error)
    }
})

app.get('/getdirection', async (req, res) => {
    try{
        const [result] = await connection.query('SELECT id_direction, direction_name FROM direction;')
        if (result.length == 0) {
            return res.status(500).json('направления не вывеоись')
        }
        res.status(200).json(result)
    } catch(error) {
        res.status(500).json('ошибка в направлениях: ', error)
        console.log('ошибка в направлениях: ', error)
    }
})

app.get('/gettrainer', async (req, res) => {
    try{
        const [result] = await connection.query('SELECT id_user_data, user_data_last_name, user_data_name, user_data_surname FROM user_data where user_data_login like \'trainer%\';')
        if (result.length == 0) {
            return res.status(500).json('тренара не вывеоись')
        }
        res.status(200).json(result)
    } catch(error) {
        res.status(500).json('ошибка в тренара: ', error)
        console.log('ошибка в тренара: ', error)
    }
})

app.get('/gethall', async (req, res) => {
    try{
        const [result] = await connection.query('SELECT id_hall, hall_name FROM hall')
        if (result.length == 0) {
            return res.status(500).json('залы не вывеоись')
        }
        res.status(200).json(result)
    } catch(error) {
        res.status(500).json('ошибка в залы: ', error)
        console.log('ошибка в залы: ', error)
    }
})

app.put('/updatestatus', async(req,res) => {
    try{
        const {id_recording} = req.body;
        const status_num_ = await connection.query('SELECT recording_id_status FROM recording where id_recording = ?', [id_recording])
        console.log(status_num_[0][0].recording_id_status)
        let status_num = status_num_[0][0].recording_id_status;
        if (status_num == 2) {
            status_num = 1
            console.log(status_num)
        } else {
            status_num = 2
            console.log(status_num)
        }
        await connection.query('update recording set recording_id_status = ? where id_recording = ?', [status_num, id_recording])
        
        return res.status(200).json('успешно изменилось')
    } catch(error) {
        res.status(500).json('ошибка в sttaus: ', error)
        console.log('ошибка в status: ', error)
    }
})

app.post("/getmyrecorders", async(req, res) => {
    try{
        const {recording_id_login} = req.body
        const [result] = await connection.query(`
            SELECT 
                r.id_recording,
                sh.schedule_id_direction,
                r.recording_id_login,
                u.user_data_last_name,
                u.user_data_name,
                r.recording_date,
                s.recording_status_name,
                d.direction_name
            FROM recording r
            join schedule sh on r.recording_id_workout = sh.id_schedule
            join user_data u on r.recording_id_login = u.id_user_data
            join recording_status s on r.recording_id_status = s.id_recording_status
            join direction d on sh.schedule_id_direction = d.id_direction
            where r.recording_id_login = ?
            `, [recording_id_login])
        if(result.length == 0) {
            return res.status(500).json("записей нет")
        }
        return res.status(200).json(result);
    } catch(error) {
        res.status(500).json(error)
        console.log("ошибка в записяъ :",error)
    } 
})

const PORT = 3000
app.listen(PORT, () => {
    console.log('listen server at port ', PORT)
})