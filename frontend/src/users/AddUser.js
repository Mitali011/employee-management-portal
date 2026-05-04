import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AddUser() {

  let navigate=useNavigate();

  const [user, setUsers] = useState({
    name: "",
    username: "",
    email: "",
  });

  const { name, username, email } = user;

  const onInputChange = (e) => {
    setUsers({ ...user, [e.target.name]: e.target.value });
  };

  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  
  const onSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!/^[A-Za-z\s]+$/.test(user.name)) {
      newErrors.name = "Name should contain only letters";
    }

    if (!/^[A-Za-z0-9]+$/.test(user.username)) {
      newErrors.username = "Username should contain only letters and numbers";
    }

    if (!/\S+@\S+\.\S+/.test(user.email)) {
      newErrors.email = "Invalid email format";
    }

    // stop if frontend errors
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await axios.post("http://localhost:8080/user", user);
      navigate("/");
    } catch (err) {
      console.log(err);

      if (err.response?.status === 400) {
        setErrors({ general: "Backend validation failed" });
        }
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
          <h2 className="text-center m-4">Register User</h2>

          {error && <p style={{ color:"red"}}>{error}</p>}

          <form onSubmit={(e) => onSubmit(e)}>
            <div className="mb-3">
              <label htmlFor="Name" className="form-label">
                Name
              </label>
              <input
                type={"text"}
                className="form-control"
                placeholder="Name"
                name="name"
                value={name}
                onChange={(e) => onInputChange(e)}
              ></input>
              {errors.name && <p style={{ color:"red"}}>{errors.name}</p>}
            </div>

            <div className="mb-3">
              <label htmlFor="Username" className="form-label">
                Username
              </label>
              <input
                type={"text"}
                className="form-control"
                placeholder="Username"
                name="username"
                value={username}
                onChange={(e) => onInputChange(e)}
              ></input>
              {errors.username && <p style={{ color:"red"}}>{errors.username}</p>}
            </div>

            <div className="mb-3">
              <label htmlFor="Email" className="form-label">
                E-mail
              </label>
              <input
                type={"text"}
                className="form-control"
                placeholder="E-mail"
                name="email"
                value={email}
                onChange={(e) => onInputChange(e)}
              ></input>
              {errors.email && <p style={{ color:"red"}}>{errors.email}</p>}
            </div>

            <button type="submit" className="btn btn-outline-primary">
              Submit
            </button>
            <Link type="submit" className="btn btn-outline-danger mx-2" to="/">
              Cancel
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
