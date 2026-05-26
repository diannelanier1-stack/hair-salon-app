import React, { useState } from "react";
import "./App.css";
import { supabase } from "./supabase";
function App() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("dashboard");

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem("hairCenterAppointments");

    if (saved) {
      return JSON.parse(saved);
    }

    return [
      {
        name: "Maria Johnson",
        service: "Hair Treatment",
        date: "2026-05-24",
        time: "10:00",
        notes: "Follow-up treatment",
      },
      {
        name: "David Smith",
        service: "Scalp Therapy",
        date: "2026-05-24",
        time: "13:30",
        notes: "First visit",
      },
    ];
  });

  async function addAppointment(newAppointment) {
  const { error } = await supabase
    .from("appointments")
    .insert([newAppointment]);

  if (error) {
    console.log(error);
    alert("Database error");
    return;
  }

  const updated = [newAppointment, ...appointments];

  setAppointments(updated);

  localStorage.setItem(
    "hairCenterAppointments",
    JSON.stringify(updated)
  );

  setPage("dashboard");
}

  return (
    <div className="app">
      <aside>
        <h2>Hair Centers</h2>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("book")}>Book Appointment</button>
        <button onClick={() => setPage("services")}>Services</button>
        <button onClick={() => setPage("membership")}>Membership</button>
        {role === "admin" && (
          <button onClick={() => setPage("clients")}>Clients</button>
        )}
        <button onClick={() => setRole(null)}>Logout</button>
      </aside>

      <main>
        {page === "dashboard" && (
          <Dashboard role={role} appointments={appointments} />
        )}
        {page === "book" && <Booking onAddAppointment={addAppointment} />}
        {page === "services" && <Services />}
        {page === "membership" && <Membership />}
        {page === "clients" && role === "admin" && <Clients />}
      </main>
    </div>
  );
}

function Dashboard({ role, appointments }) {
  return (
    <>
      <h1>{role === "admin" ? "Admin Dashboard" : "Client Dashboard"}</h1>

      <div className="cards">
        <div className="card">
          <p>Upcoming Appointments</p>
          <h2>{appointments.length}</h2>
        </div>

        <div className="card">
          <p>Active Memberships</p>
          <h2>1</h2>
        </div>

        <div className="card">
          <p>Monthly Revenue</p>
          <h2>{role === "admin" ? "$8,420" : "N/A"}</h2>
        </div>
      </div>

      <div className="form-card">
        <h2>Upcoming Appointments</h2>

        {appointments.map((appointment, index) => (
          <p key={index}>
            <strong>{appointment.name}</strong> — {appointment.service} —{" "}
            {appointment.date} at {appointment.time}
          </p>
        ))}
      </div>
    </>
  );
}

function Booking({ onAddAppointment }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    service: "Hair Consultation",
    notes: "",
  });

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name || !form.date || !form.time) {
      alert("Please enter your name, date, and time.");
      return;
    }

    onAddAppointment(form);
  }

  return (
    <>
      <h1>Book Appointment</h1>

      <form className="form-card" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
        />

        <select name="service" value={form.service} onChange={handleChange}>
          <option>Hair Consultation</option>
          <option>Hair Treatment</option>
          <option>Scalp Therapy</option>
          <option>Facial Spa Treatment</option>
          <option>Massage Therapy</option>
        </select>

        <textarea
          name="notes"
          placeholder="Notes or special requests"
          value={form.notes}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Book Appointment</button>
      </form>
    </>
  );
}

function Services() {
  return (
    <>
      <h1>Services</h1>

      <div className="cards">
        <div className="card">
          <h2>Hair Consultation</h2>
          <p>Professional consultation for hair and scalp wellness.</p>
          <strong>$50</strong>
        </div>

        <div className="card">
          <h2>Hair Treatment</h2>
          <p>Customized treatment for fuller, healthier-looking hair.</p>
          <strong>$120</strong>
        </div>

        <div className="card">
          <h2>Scalp Therapy</h2>
          <p>Relaxing scalp wellness session to support healthy growth.</p>
          <strong>$95</strong>
        </div>

        <div className="card">
          <h2>Facial Spa Treatment</h2>
          <p>Rejuvenating facial treatment for glowing skin.</p>
          <strong>$85</strong>
        </div>
      </div>
    </>
  );
}

function Membership() {
  return (
    <>
      <h1>Membership Plans</h1>

      <div className="cards">
        <div className="card">
          <h2>Beauty Basic</h2>
          <p>Priority booking and 5% off services.</p>
          <h3>$49/mo</h3>
          <button>Choose Plan</button>
        </div>

        <div className="card">
          <h2>Spa Plus</h2>
          <p>Monthly treatment and 10% off products.</p>
          <h3>$99/mo</h3>
          <button>Choose Plan</button>
        </div>

        <div className="card">
          <h2>Elite Care</h2>
          <p>Premium treatments and VIP scheduling.</p>
          <h3>$199/mo</h3>
          <button>Choose Plan</button>
        </div>
      </div>
    </>
  );
}

function Clients() {
  return (
    <>
      <h1>Clients</h1>

      <div className="form-card">
        <p>Maria Johnson — Active Client</p>
        <p>David Smith — Active Client</p>
        <p>Angela Brown — Active Client</p>
      </div>
    </>
  );
}

export default App;