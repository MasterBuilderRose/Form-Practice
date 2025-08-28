import React, { useState } from "react";

function Form9() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const apiUrl = "https://jsonplaceholder.typicode.com/users";

    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ name, email}),
      } );

      if (res.ok) {
        setMessage("User added successfully ✅");
        setName("");
        setEmail("")
      }
      else {
        setMessage("Something went wrong ❌");
      }
    } catch (error) {
      setMessage("Error: " + error.message)
    }
  };

  return (
    <div>
      <h2>Add User</h2>
      <form onSubmit={handleSubmit}>
        <input
          required
          placeholder="Type Your Name"
          type="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          required
          placeholder="Type Your Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Form9;
