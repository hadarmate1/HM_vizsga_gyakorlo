const express = require("express");
const mysql = require("mysql2/promise");
const app = express();
const port = 3000;

app.use(express.json());

const dbConfig = {
    host: "localhost",
    port: 3307,
    user: "root",
    password: "",
    database:"naprendszer"
};

const pool = mysql.createPool(dbConfig);

app.get("/bolygok", async (req, res) => {
    try {
        const [adatok] = await pool.query(
            "SELECT * FROM bolygok"
        );

        res.status(200).json(adatok);
    }
    catch (hiba) {
        res.status(500).send("Adatbazis hiba: " + hiba.message);
    }
 
});
  
app.delete("/torles/:id", async (req, res) => {
    try {
        const id = req.query.bolygo_id;

        const [eredmeny] = await pool.query(
            "DELETE FROM bolygok WHERE bolygo_id = ?",
            [id]
        );

        if (eredmeny.affectedRows === 0) {
            return res.status(404).send();
        }

        res.status(200).send();
    }
    catch (hiba) {
        console.log(hiba);
        res.status(500).send(hiba.message);
    }
});

app.post("/ujbolygo", async (req, res) => {
    try {
        const { neve, tipus_id, tomeg, egyenlitori_sugar,
            holdak_szama, nap_tavolsag, leiras } = req.body;

        if (!neve || !tipus_id || tomeg == null ||
            egyenlitori_sugar == null || holdak_szama == null ||
            nap_tavolsag == null || !leiras) {
            return res.status(400).send("A név megadása kötelező");
        }

        const [adatok] = await pool.query(
            "INSERT INTO bolygok (neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, leiras) VALUES (?, ?, ?, ?, ?, ?, ?)",
            [neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, leiras]
        );

        res.status(201).json({
            bolygo_id: adatok.insertId
        });

    } catch (hiba) {
        res.status(500).send("Adatbazis hiba");
    }
});

app.get("/tipusok", async (req, res) => {
    try {
        const [adatok] = await pool.query(
            "SELECT tipus_neve FROM tipusok"
        );

        res.status(200).json(adatok);

    } catch (hiba) {
        res.status(500).send(
            "Adatbazis hiba: " + hiba.message
        );
    }
});

app.listen(port, () => {
    console.log("Szerver fut a " + port + " porton!");
}); ;;