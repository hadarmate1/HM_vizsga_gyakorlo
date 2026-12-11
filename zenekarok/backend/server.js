const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 3000;

app.use(express.json());

const dbConfig = {
    host: "127.0.0.1",
    port: 3307,
    user: "root",
    password:"",
    database:"rock_zenekarok_70s",
    
};

const pool = mysql.createPool(dbConfig);

// Diákok lekérése
app.get("/api/zenekarok", async (req, res) => {
    try {
        const [diakok] = await pool.query(`
            SELECT * FROM zenekarok;
        `);

        res.status(200).json(diakok);

    } catch (hiba) {
        console.log(hiba);
        res.status(500).json({ hiba: "Adatbázis hiba" });
    }
});



app.post("/api/ujzenekar", async (req, res) => {
    try {
        const { nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url } = req.body;

        if (nev === undefined || stilus_id === undefined || orszag === undefined || varos === undefined || aktiv_evek === undefined || tagok === undefined || legsikeresebb_album === undefined || kep_url === undefined) {
            return res.status(400).json("Hiányos adatok.");
        }

        const [eredmeny] = await pool.query(
            "INSERT INTO zenekarok (nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url]
        );

        res.status(201).json({ id: eredmeny.insertId });

    } catch (hiba) {
        console.error("ADATBÁZIS HIBA:", hiba);
        res.status(500).json({
            hiba: hiba.message,
            kod: hiba.code
        });
    }
});

app.get("/api/stilus", async (req, res) => {
    try {
        const [stilusok] = await pool.query("SELECT stilus_neve FROM stilusok");
        res.status(200).json(stilusok);
    } catch (hiba) {
        console.log(hiba);
        res.status(500).json({ hiba: "Adatbázis hiba" });
    }
});
app.listen(PORT, () => {
    console.log("A szerver fut: http://localhost:" + PORT);
});