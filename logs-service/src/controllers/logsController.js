// src/controllers/logController.js

export const getLogs = (req, res) => {
  const { env, service, level, from, to, text } = req.query;

  let logs = [
    {
      timestamp: "2025-01-24T03:20:00Z",
      env: "prod",
      service: "AuthServices",
      level: "ERROR",
      code: "401",
      message: "Unauthorized access attempt"
    },
    {
      timestamp: "2025-11-24T03:22:00Z",
      env: "prod",
      service: "FundsTransferService",
      level: "WARN",
      code: "FTX-102",
      message: "Transaction delayed"
    },
    {
      timestamp: "2025-11-24T03:25:00Z",
      env: "dev",
      service: "NotificationService",
      level: "INFO",
      code: "200",
      message: "Notification sent successfully"
    },
       {
      timestamp: "2025-11-24T03:20:00Z",
      env: "prod",
      service: "AuthServices",
      level: "ERROR",
      code: "401",
      message: "Unauthorized access attempt"
    },
    {
      timestamp: "2025-11-24T03:22:00Z",
      env: "prod",
      service: "FundsTransferService",
      level: "WARN",
      code: "FTX-102",
      message: "Transaction delayed"
    },
    {
      timestamp: "2025-11-24T03:25:00Z",
      env: "dev",
      service: "NotificationService",
      level: "INFO",
      code: "200",
      message: "Notification sent successfully"
    },   {
      timestamp: "2025-11-24T03:20:00Z",
      env: "prod",
      service: "AuthServices",
      level: "ERROR",
      code: "401",
      message: "Unauthorized access attempt"
    },
    {
      timestamp: "2025-11-24T03:22:00Z",
      env: "prod",
      service: "FundsTransferService",
      level: "WARN",
      code: "FTX-102",
      message: "Transaction delayed"
    },
    {
      timestamp: "2025-11-24T03:25:00Z",
      env: "dev",
      service: "NotificationService",
      level: "INFO",
      code: "200",
      message: "Notification sent successfully"
    },   {
      timestamp: "2025-11-24T03:20:00Z",
      env: "prod",
      service: "AuthServices",
      level: "ERROR",
      code: "401",
      message: "Unauthorized access attempt"
    },
    {
      timestamp: "2025-11-24T03:22:00Z",
      env: "prod",
      service: "FundsTransferService",
      level: "WARN",
      code: "FTX-102",
      message: "Transaction delayed"
    },
    {
      timestamp: "2025-11-24T03:25:00Z",
      env: "dev",
      service: "NotificationService",
      level: "INFO",
      code: "200",
      message: "Notification sent successfully"
    },   {
      timestamp: "2025-11-24T03:20:00Z",
      env: "prod",
      service: "AuthServices",
      level: "ERROR",
      code: "401",
      message: "Unauthorized access attempt"
    },
    {
      timestamp: "2025-11-24T03:22:00Z",
      env: "prod",
      service: "FundsTransferService",
      level: "WARN",
      code: "FTX-102",
      message: "Transaction delayed"
    },
    {
      timestamp: "2025-11-24T03:25:00Z",
      env: "dev",
      service: "NotificationService",
      level: "INFO",
      code: "200",
      message: "Notification sent successfully"
    },   {
      timestamp: "2025-11-24T03:20:00Z",
      env: "prod",
      service: "AuthServices",
      level: "ERROR",
      code: "401",
      message: "Unauthorized access attempt"
    },
    {
      timestamp: "2025-11-24T03:22:00Z",
      env: "prod",
      service: "FundsTransferService",
      level: "WARN",
      code: "FTX-102",
      message: "Transaction delayed"
    },
    {
      timestamp: "2025-11-24T03:25:00Z",
      env: "dev",
      service: "NotificationService",
      level: "INFO",
      code: "200",
      message: "Notification sent successfully"
    }
  ];

  // Apply filters
  if (env) logs = logs.filter(l => l.env === env);
  if (service) logs = logs.filter(l => l.service === service);
  if (level) logs = logs.filter(l => l.level === level);
  if (text) logs = logs.filter(l => l.message.toLowerCase().includes(text.toLowerCase()));
  if (from) logs = logs.filter(l => new Date(l.timestamp) >= new Date(from));
  if (to) logs = logs.filter(l => new Date(l.timestamp) <= new Date(to));

  res.json(logs);
};
