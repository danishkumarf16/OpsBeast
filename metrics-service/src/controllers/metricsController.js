// src/controllers/metricController.js

// Dummy Latency Data
export const getLatency = (req, res) => {
  const latencyData = [
    { service: "AuthService", latency: 120 },
    { service: "FundsTransferService", latency: 250 },
    { service: "NotificationService", latency: 80 }
  ];
  res.json(latencyData);
};

// Dummy Error Count Data
export const getErrors = (req, res) => {
  const errorData = [
    { service: "AuthService", errors: 5 },
    { service: "FundsTransferService", errors: 12 },
    { service: "NotificationService", errors: 2 }
  ];
  res.json(errorData);
};

// Dummy Uptime Data
export const getUptime = (req, res) => {
  const uptimeData = [
    { service: "AuthService", uptime: "99.5%" },
    { service: "FundsTransferService", uptime: "98.2%" },
    { service: "NotificationService", uptime: "99.9%" }
  ];
  res.json(uptimeData);
};
