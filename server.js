const app = require("./src/app");

// --- ADD THIS TEMPORARY ROUTE ---
app.post('/banana', (req, res) => {
    res.send("THE SERVER HEARS YOU!");
});
// --------------------------------

app.listen(3000, () => {
    console.log("Server is running - BANANA");
});