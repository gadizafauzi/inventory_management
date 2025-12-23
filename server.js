const express = require('express');
const mysql = require('mysql2');
const app = express();

//midleware
app.use(express.json());
app.use(express.urlencoded({extended :true}));
app.use(express.static("public"));

//koneksikan ke database
const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "db_inventory"
});

db.connect(() => console.log("Database connected"));

//CREATE
app.post ("/barang" , (req,res) => {
    const { nama_barang,kategori,stok,harga } = req.body;
    db.query(
        "insert into barang values (null,?,?,?,?)",
        [nama_barang,kategori,stok,harga],
        () => res.json({pesan : "barng di tambahkan"})
    );
});

//READ
app.get("/barang",(req,res) => {
    db.query("select * from barang",(err,result) => res.json(result));
});

//UPDATE
app.put("/barang/:id",(req,res) => {
    const { stok , harga } =req.body;
    db.query (
        "update barang set stok = ? , harga=? where id=?",
        [stok,harga,req.params.id],
        () => res.json ({pesan : "barang di update"})
    );
});

//DELETE
app.delete("/barang/:id",(req,res) => {
    db.query(
        "delete from barang where id=?",
        [req.params.id],
        () => res.json({pesan : "barang dihapus"})
    );
});

app.listen(3000,() => 
    console.log("server berjalan di port 3000")
);
