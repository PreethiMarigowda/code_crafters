const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json());

/* ===================== BASIC ===================== */

// Home route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Test DB
app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err, result) => {
    if (err) {
      console.log(err);
      res.send("DB error");
    } else {
      res.send("DB connected!");
    }
  });
});

/* ===================== AUTH ===================== */

// Register
app.post("/register", (req, res) => {
  const { name, email, password, role } = req.body;

  const sql =
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, password, role], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error inserting user");
    } else {
      res.send("User registered successfully ✅");
    }
  });
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error during login");
    } else {
      if (result.length > 0) {
        res.send({
          message: "Login successful ✅",
          user: result[0],
        });
      } else {
        res.send("Invalid email or password ❌");
      }
    }
  });
});

/* ===================== DONATIONS ===================== */

// Add Donation
app.post("/donate", (req, res) => {
  const { food_name, quantity, expiry, donor_id } = req.body;

  const sql = `
    INSERT INTO donations (food_name, quantity, expiry, donor_id, status)
    VALUES (?, ?, ?, ?, 'available')
  `;

  db.query(sql, [food_name, quantity, expiry, donor_id], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error adding donation");
    } else {
      res.send("Donation added successfully 🍱");
    }
  });
});

// Get ONLY available donations
app.get("/donations", (req, res) => {
  const sql = "SELECT * FROM donations WHERE status = 'available'";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error fetching donations");
    } else {
      res.send(result);
    }
  });
});

// Claim Donation (with receiver tracking)
app.put("/claim/:id", (req, res) => {
  const donationId = req.params.id;
  const { receiver_id } = req.body;

  const sql = `
    UPDATE donations 
    SET status = 'claimed', receiver_id = ?
    WHERE id = ?
  `;

  db.query(sql, [receiver_id, donationId], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error claiming donation");
    } else {
      res.send("Donation claimed successfully 🤝");
    }
  });
});

/* ===================== SERVER ===================== */

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// ✅ Get donations by donor
app.get("/my-donations/:donorId", (req, res) => {
  const donorId = req.params.donorId;

  const sql = "SELECT * FROM donations WHERE donor_id = ?";

  db.query(sql, [donorId], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error fetching donor donations");
    } else {
      res.send(result);
    }
  });
});

// ✅ Get claimed donations by receiver
app.get("/my-claims/:receiverId", (req, res) => {
  const receiverId = req.params.receiverId;

  const sql = "SELECT * FROM donations WHERE receiver_id = ?";

  db.query(sql, [receiverId], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error fetching claimed donations");
    } else {
      res.send(result);
    }
  });
});

// ✅ Assign delivery agent
app.put("/assign-delivery/:id", (req, res) => {
  const donationId = req.params.id;
  const { delivery_agent_id } = req.body;

  const sql = `
    UPDATE donations 
    SET delivery_agent_id = ?, delivery_status = 'assigned'
    WHERE id = ?
  `;

  db.query(sql, [delivery_agent_id, donationId], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error assigning delivery agent");
    } else {
      res.send("Delivery agent assigned 🚚");
    }
  });
});

// ✅ Update delivery status
app.put("/update-delivery/:id", (req, res) => {
  const donationId = req.params.id;
  const { status } = req.body;

  const sql = `
    UPDATE donations 
    SET delivery_status = ?
    WHERE id = ?
  `;

  db.query(sql, [status, donationId], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error updating delivery status");
    } else {
      res.send("Delivery status updated 📦");
    }
  });
});

// ✅ Get deliveries for agent
app.get("/my-deliveries/:agentId", (req, res) => {
  const agentId = req.params.agentId;

  const sql = `
    SELECT * FROM donations 
    WHERE delivery_agent_id = ?
  `;

  db.query(sql, [agentId], (err, result) => {
    if (err) {
      res.send("Error fetching deliveries");
    } else {
      res.send(result);
    }
  });
});

// 🤖 AI: Get urgent donations
app.get("/urgent-donations", (req, res) => {
  const sql = `
    SELECT *, 
    TIMESTAMPDIFF(HOUR, NOW(), expiry) AS hours_left
    FROM donations
    WHERE status = 'available'
    HAVING hours_left <= 6
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error fetching urgent donations");
    } else {
      res.send(result);
    }
  });
});