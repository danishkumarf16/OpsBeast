// src/controllers/healthController.js

export const getHealth = (req, res) => {
  const healthData = [
    {
      service: "AuthService",
      status: "Healthy",
      uptime: "99.5%",
      latency: "120ms",
      lastChecked: new Date().toISOString()
    },
    {
      service: "FundsTransferService",
      status: "Degraded",
      uptime: "98.2%",
      latency: "250ms",
      lastChecked: new Date().toISOString()
    },
    {
      service: "NotificationService",
      status: "Healthy",
      uptime: "99.9%",
      latency: "80ms",
      lastChecked: new Date().toISOString()
    }
  ];

  res.json(healthData);
};
