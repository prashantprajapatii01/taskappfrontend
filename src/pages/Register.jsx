import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/auth/register",
        formData
      );

      navigate("/login");

    } catch (error) {

      alert(
        error.response?.data?.message
      );

    }
  };

  return (
    <div className="container">

      <div className="row justify-content-center mt-5">

        <div className="col-md-5">

          <div className="card shadow">

            <div className="card-body">

              <h2 className="text-center mb-4">
                Register
              </h2>

              <form onSubmit={handleSubmit}>

                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Name"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value
                    })
                  }
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Email"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value
                    })
                  }
                />

                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Password"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value
                    })
                  }
                />

                <div className="d-flex justify-content-between align-items-center mt-3">
  
  <span>Already have an account?</span>

  <Link
    to="/login"
    className="btn btn-success"
  >
    Login
  </Link>

</div>
              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;