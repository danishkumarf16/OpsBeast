import { exec } from "child_process";

export const searchDocker = (req, res) => {
  const { image, container, port } = req.query;
  let command = "";

  if (image) {
    command = `docker images --filter=reference=${image} --format "{{.Repository}}:{{.Tag}} {{.ID}}"`;
  } else if (container) {
    command = `docker ps --filter name=${container} --format "{{.Names}} {{.Status}}"`;
  } else if (port) {
    command = `docker ps -a --filter publish=${port} --format "{{.Names}} {{.Ports}}"`;
  } else {
    return res.status(400).json({ error: "Please provide image, container, or port" });
  }

  exec(command, (err, stdout, stderr) => {
    if (err) return res.status(500).json({ error: stderr });
    const result = stdout.trim().split("\n").filter(line => line !== "");
    res.json({ command, result });
  });
};
