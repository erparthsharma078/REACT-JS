import { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState({
    user_id: "",
    username: "",
    email: "",
    mobile: ""
  });

  const [message, setMessage] = useState("");

  const handleInput = (e) => {
    const { name, value } = e.target;

    setInput((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/register/", input);

      setMessage(response.data.message);

      setInput({
        user_id: "",
        username: "",
        email: "",
        mobile: ""
      });
    } catch (error) {
      const data = error.response?.data;

      if (data?.error && typeof data.error === "object") {
        setMessage(Object.values(data.error).flat().join(" "));
      } else {
        setMessage(data?.error || "Data save nahi hua.");
      }
    }
  };

  return (
    <div>
      <h1>User Registration</h1>

      <form onSubmit={handleSubmit}>
        <p>
          User ID
          <input name="user_id" value={input.user_id}
            onChange={handleInput} required />
        </p>

        <p>
          Username
          <input name="username" value={input.username}
            onChange={handleInput} required />
        </p>

        <p>
          Email
          <input type="email" name="email" value={input.email}
            onChange={handleInput} required />
        </p>

        <p>
          Mobile
          <input type="tel" name="mobile" value={input.mobile}
            onChange={handleInput} required />
        </p>

        <button type="submit">Register</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default App;