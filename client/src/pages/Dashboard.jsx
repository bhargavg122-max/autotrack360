import {useEffect, useState} from 'react'
import axios from 'axios'

const Dashboard = () => {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    getBookings()
  }, [])

  const getBookings = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/bookings',
      )

      setBookings(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const deleteBooking = async id => {
    try {
      await axios.delete(
        `http://localhost:5000/api/bookings/${id}`,
      )

      getBookings()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={{padding: '30px'}}>
      <h1>All Bookings</h1>

      {bookings.map(each => (
        <div
          key={each.id}
          style={{
            border: '1px solid gray',
            padding: '15px',
            marginBottom: '10px',
          }}
        >
          <h3>{each.customer_name}</h3>

          <p>{each.vehicle_model}</p>

          <p>{each.service_type}</p>

          <p>{each.booking_date}</p>

          <button
            type="button"
            onClick={() => deleteBooking(each.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}

export default Dashboard