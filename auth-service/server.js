import app from "./src/app.js";
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// app.listen(5001, () => console.log("Auth Service running on 5001"));