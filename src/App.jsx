import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import "./App.css";

function App() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });

  async function fetchAppointments() {
    setLoading(true);

    const { data, error } = await supabase
      .from("appointments")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching appointments:", error.message);
    } else {
      setAppointments(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchAppointments();
  }, []);
async function deleteAppointment(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this appointment?"
  );

  if (!confirmDelete) return;

  const { data, error } = await supabase
    .from("appointments")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    console.error("Error deleting appointment:", error);
    alert(error.message);
    return;
  }

  console.log("Deleted appointment:", data);
  await fetchAppointments();
}
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await supabase.from("appointments").insert([
      {
        name: formData.name,
        phone: formData.phone,
        email: formData.email, 
        
        service: formData.service,
        date: formData.date,
        time: formData.time,
        notes: formData.notes,
      },
    ]);

    if (error) {
  console.error("Error saving appointment:", error);
  alert(error.message);
  return;
}

    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      date: "",
      time: "",
      notes: "",
    });

    await fetchAppointments();
    alert("Appointment saved successfully!");
  }

  return (
    <div className="app">
      <header>
        <h1>Hair Centers Salon & Spa</h1>
        <p>Appointment Booking Dashboard</p>
      </header>

      <main>
        <section className="booking-section">
          <h2>Book an Appointment</h2>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              type="text"
              placeholder="Client Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              name="service"
              type="text"
              placeholder="Service Requested"
              value={formData.service}
              onChange={handleChange}
              required
            />

            <input
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <input
              name="time"
              type="time"
              value={formData.time}
              onChange={handleChange}
              required
            />

            <textarea
              name="notes"
              placeholder="Notes"
              value={formData.notes}
              onChange={handleChange}
            />

            <button type="submit">Save Appointment</button>
          </form>
        </section>

        <section className="dashboard-section">
          <h2>Cloud Appointment Dashboard</h2>

          <button onClick={fetchAppointments}>Refresh Dashboard</button>

          {loading ? (
            <p>Loading appointments...</p>
          ) : appointments.length === 0 ? (
            <p>No appointments found.</p>
          ) : (
            <div className="appointments-list">
              {appointments.map((appointment) => (
                <div className="appointment-card" key={appointment.id}>
                  <h3>{appointment.name}</h3>
                  <p><strong>Phone:</strong> {appointment.phone}</p>
                  <p><strong>Email:</strong> {appointment.email}</p>
                  <p><strong>Service:</strong> {appointment.service}</p>
                  <p><strong>Date:</strong> {appointment.date}</p>
                  <p><strong>Time:</strong> {appointment.time}</p>
                  <p><strong>Notes:</strong> {appointment.notes}</p>
                <button onClick={() => deleteAppointment(appointment.id)}>

  Delete Appointment
</button> 
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;