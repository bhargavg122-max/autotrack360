const express = require('express')
const cors = require('cors')

const path = require('path')

const sqlite3 = require('sqlite3')
const {open} = require('sqlite')

const app = express()

app.use(cors())
app.use(express.json())

const dbPath = path.join(__dirname, 'database.db')

let db = null

const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })

    await db.exec(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT,
        vehicle_model TEXT,
        service_type TEXT,
        booking_date TEXT,
        status TEXT
      )
    `)

    app.listen(5000, () => {
      console.log('Server Running at http://localhost:5000/')
    })
  } catch (e) {
    console.log(`DB Error: ${e.message}`)
  }
}

initializeDBAndServer()

app.get('/', async (request, response) => {
  response.send('Backend Running')
})

app.get('/api/bookings', async (request, response) => {
  const data = await db.all('SELECT * FROM bookings')

  response.send(data)
})

app.post('/api/bookings', async (request, response) => {
  const {
    customer_name,
    vehicle_model,
    service_type,
    booking_date,
  } = request.body

  await db.run(`
    INSERT INTO bookings
    (
      customer_name,
      vehicle_model,
      service_type,
      booking_date,
      status
    )
    VALUES
    (
      '${customer_name}',
      '${vehicle_model}',
      '${service_type}',
      '${booking_date}',
      'Pending'
    )
  `)

  response.send('Booking Added')
})

app.delete('/api/bookings/:id', async (request, response) => {
  const bookingId = request.params.id

  await db.run(
    'DELETE FROM bookings WHERE id = ?',
    bookingId,
  )

  response.send('Deleted Successfully')
})