import {useState} from 'react'
import {Link} from 'react-router-dom'
import axios from 'axios'

const Bookings = () => {
  const [customerName, setCustomerName] = useState('')
  const [vehicleModel, setVehicleModel] = useState('')
  const [serviceType, setServiceType] = useState('')
  const [bookingDate, setBookingDate] = useState('')

  const submitBooking = async event => {
    event.preventDefault()

    const bookingData = {
      customer_name: customerName,
      vehicle_model: vehicleModel,
      service_type: serviceType,
      booking_date: bookingDate,
    }

    await axios.post(
      'http://localhost:5000/api/bookings',
      bookingData,
    )

    alert('Booking Added')

    setCustomerName('')
    setVehicleModel('')
    setServiceType('')
    setBookingDate('')
  }

  return (
    <div style={{padding: '30px'}}>
      <h1>Vehicle Service Booking</h1>

      <Link to="/dashboard">
  <button type="button">View Dashboard</button>
</Link>

<br />
<br />

      <form onSubmit={submitBooking}>
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={event => setCustomerName(event.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Vehicle Model"
          value={vehicleModel}
          onChange={event => setVehicleModel(event.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Service Type"
          value={serviceType}
          onChange={event => setServiceType(event.target.value)}
        />

        <br />
        <br />

        <input
          type="date"
          value={bookingDate}
          onChange={event => setBookingDate(event.target.value)}
        />

        <br />
        <br />

        <button type="submit">Add Booking</button>
      </form>
    </div>
  )
}

export default Bookings