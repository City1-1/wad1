const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));


app.get("/data", (req, res) => {
    fs.readFile("data.json", "utf8", (err, data) => {
        if (err) return res.status(500).send("Error reading file");
        res.json(JSON.parse(data));
        
    });
});


app.post("/data", (req, res) => {
    const newData = req.body;
    

    fs.readFile("data.json", "utf8", (err, data) => {
        let jsonData = [];

        if (!err && data) {
            jsonData = JSON.parse(data);
        }

        jsonData.push(newData);

        fs.writeFile("data.json", JSON.stringify(jsonData, null, 2), (err) => {
            if (err) return res.status(500).send("Error writing file");
            res.json({ message: "Data added successfully" });
        });
    });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));                                                                                                                                                                                                                                                     