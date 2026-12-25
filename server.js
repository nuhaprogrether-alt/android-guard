
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    project: "Android Guard",
    status: "online",
    message: "Security Demo Backend"
  });
});

app.get("/healthz", (req, res) => {
  res.json({ status: "healthy" });
});

app.post("/test-report", (req, res) => {
  const { cameraPermission, locationPermission } = req.body || {};

  res.json({
    success: true,
    message: "Test report received",
    cameraPermission: cameraPermission || "not provided",
    locationPermission: locationPermission || "not provided"
  });
});

app.listen(PORT, () => {
  console.log(`Android Guard running on port ${PORT}`);
});
