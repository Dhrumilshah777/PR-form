import React, { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    age: "",
    password: "",
    gender: "",
    address: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!/^[A-Za-z0-9]{3,}$/.test(form.id)) {
      newErrors.id = "enter Id";
    }

    if (!/^[A-Za-z\s]+$/.test(form.name)) {
      newErrors.name = "enter name";
    }

    if (!/^[\w.-]+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/.test(form.email)) {
      newErrors.email = "Invalid email address.";
    }

    if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone number must be 10 digits.";
    }

    if (!form.age || isNaN(form.age) || form.age < 10 || form.age > 100) {
      newErrors.age = "Age must be a number between 10 and 100.";
    }

    if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (!form.gender) {
      newErrors.gender = "Please select gender.";
    }

    if (!form.address.trim()) {
      newErrors.address = "enter Address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  if (validate()) {
    alert(`
      ID: ${form.id}
      Name: ${form.name}
      Email: ${form.email}
      Phone: ${form.phone}
      Age: ${form.age}
      Password: ${form.password}
      Gender: ${form.gender}
      Address: ${form.address}
    `);
  }
};


  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2> Form Validation</h2>

        <input
          type="text"
          name="id"
          placeholder="ID"
          value={form.id}
          onChange={handleChange}
        />
        {errors.id && <span className="error">{errors.id}</span>}

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <span className="error">{errors.name}</span>}

        <input
          type="text"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />
        {errors.phone && <span className="error">{errors.phone}</span>}

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />
        {errors.age && <span className="error">{errors.age}</span>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && <span className="error">{errors.password}</span>}

        <div className="gender-group">
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={form.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={form.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>
        </div>
        {errors.gender && <span className="error">{errors.gender}</span>}

        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />
        {errors.address && <span className="error">{errors.address}</span>}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
