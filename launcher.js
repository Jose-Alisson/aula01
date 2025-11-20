const express = require("express");

const app = express()

app.use(express.static(__dirname + "/resources/"))

app.get("/2C", (req, res) => {
    res.sendFile(__dirname + "/resources/index.html")
})

app.listen(5050, () => {
    console.log("Esta funcionando")
})