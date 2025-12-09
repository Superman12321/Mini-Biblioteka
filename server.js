const app = require("./app");
const { connectDB } = require("./data/conection");

const PORT = 3030;

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
  );
});
