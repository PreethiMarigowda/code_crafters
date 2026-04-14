import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [donations, setDonations] = useState([]);

  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [expiry, setExpiry] = useState("");

  // 🔐 LOGIN
  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      setUser(res.data.user);

      const donationRes = await axios.get("http://localhost:5000/donations");
      setDonations(donationRes.data);
    } catch (err) {
      alert("Login failed ❌");
    }
  };

  // 🚪 LOGOUT
  const handleLogout = () => {
    setUser(null);
    setDonations([]);
  };

  // 🍱 ADD DONATION
  const handleAddDonation = async () => {
    try {
      await axios.post("http://localhost:5000/donate", {
        food_name: foodName,
        quantity,
        expiry,
        donor_id: user.id,
      });

      alert("Donation added 🍱");

      const res = await axios.get("http://localhost:5000/donations");
      setDonations(res.data);

      setFoodName("");
      setQuantity("");
      setExpiry("");
    } catch (err) {
      alert("Error adding donation");
    }
  };

  // 🤝 CLAIM
  const handleClaim = async (id) => {
    await axios.put(`http://localhost:5000/claim/${id}`, {
      receiver_id: user.id,
    });

    alert("Claimed 🤝");

    const res = await axios.get("http://localhost:5000/donations");
    setDonations(res.data);
  };

  // 🚚 ASSIGN DELIVERY
  const assignDelivery = async (id) => {
    await axios.put(`http://localhost:5000/assign-delivery/${id}`, {
      delivery_agent_id: 3,
    });

    alert("Delivery assigned 🚚");

    const res = await axios.get("http://localhost:5000/donations");
    setDonations(res.data);
  };

  // 📦 MARK DELIVERED
  const markDelivered = async (id) => {
    await axios.put(`http://localhost:5000/update-delivery/${id}`, {
      status: "delivered",
    });

    alert("Delivered 📦");

    const res = await axios.get("http://localhost:5000/donations");
    setDonations(res.data);
  };

  // 🔘 VIEW FUNCTIONS
  const viewAvailable = async () => {
    const res = await axios.get("http://localhost:5000/donations");
    setDonations(res.data);
  };

  const viewMyDonations = async () => {
    const res = await axios.get(
      `http://localhost:5000/my-donations/${user.id}`
    );
    setDonations(res.data);
  };

  const viewMyClaims = async () => {
    const res = await axios.get(
      `http://localhost:5000/my-claims/${user.id}`
    );
    setDonations(res.data);
  };

  const viewMyDeliveries = async () => {
    const res = await axios.get(
      `http://localhost:5000/my-deliveries/${user.id}`
    );
    setDonations(res.data);
  };

  // 🤖 AI FEATURE
  const viewUrgent = async () => {
    const res = await axios.get("http://localhost:5000/urgent-donations");
    setDonations(res.data);
  };

  return (
    <div className="container">
      {!user ? (
        <div className="form-box">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <>
          <div className="header">
            <h2>Welcome, {user.name} 👋</h2>
          </div>

          {/* 🔘 BUTTONS */}
          <div className="button-group">
            <button onClick={viewAvailable}>Available</button>
            <button onClick={viewUrgent}>Urgent 🚨</button>

            {user.role === "donor" && (
              <button onClick={viewMyDonations}>My Donations</button>
            )}

            {user.role === "receiver" && (
              <button onClick={viewMyClaims}>My Claims</button>
            )}

            {user.role === "agent" && (
              <button onClick={viewMyDeliveries}>My Deliveries</button>
            )}

            <button className="logout" onClick={handleLogout}>
              Logout
            </button>
          </div>

          {/* 🍱 ADD DONATION */}
          {user.role === "donor" && (
            <div className="form-box">
              <h3>Add Donation</h3>

              <input
                placeholder="Food Name"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
              />

              <input
                placeholder="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />

              <input
                type="datetime-local"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
              />

              <button onClick={handleAddDonation}>Add Donation</button>
            </div>
          )}

          <h3>Donations</h3>

          {donations.length === 0 ? (
            <p>No data found</p>
          ) : (
            donations.map((d) => (
              <div key={d.id} className="card">
                <p><b>{d.food_name}</b></p>
                <p>Quantity: {d.quantity}</p>
                <p>Status: {d.status}</p>

                {/* 🤖 AI ALERT (CORRECT PLACE) */}
                {Number(d.hours_left) <= 6 && (
                  <p style={{ color: "red", fontWeight: "bold" }}>
                    🚨 Urgent (Expiring Soon)
                  </p>
                )}

                {d.delivery_status && (
                  <p>Delivery: {d.delivery_status}</p>
                )}

                {/* 🤝 CLAIM */}
                {d.status === "available" && user.role === "receiver" && (
                  <button onClick={() => handleClaim(d.id)}>
                    Claim
                  </button>
                )}

                {/* 🚚 ASSIGN */}
                {user.role === "donor" && (
                  <button onClick={() => assignDelivery(d.id)}>
                    Assign Delivery
                  </button>
                )}

                {/* 📦 DELIVERY */}
                {user.role === "agent" && (
                  <button onClick={() => markDelivered(d.id)}>
                    Mark Delivered
                  </button>
                )}
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

export default App;