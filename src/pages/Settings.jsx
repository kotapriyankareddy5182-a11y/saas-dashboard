import { useState } from "react";

function Settings() {
  const [formData, setFormData] = useState({
    name: "Priyanka",
    email: "priyanka@gmail.com",
    role: "Admin"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Normally you would send data to backend here
    console.log("Updated Data:", formData);

    setMessage("Profile updated successfully!");
  };

  return (
    <div className="settings-container">
      <h2>Profile Settings</h2>

      <form onSubmit={handleSubmit} className="settings-form">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="User">User</option>
        </select>

        <button type="submit">Save Changes</button>
      </form>

      {message && <p className="success-msg">{message}</p>}
    </div>
  );
}

export default Settings;
