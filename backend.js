const orders = []

const express = require("express")
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

// Cennik
const PRICE_SMALL = 25
const PRICE_LARGE = 45

// Formularz
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/pasieka.html")
})

app.get("/orders", (req,res) => {
        res.json(orders)
    })

// Obsługa zamówienia
app.post("/order", (req,res) => {
    const small = Number(req.body.small || 0)
    const large = Number(req.body.large || 0)

    const total = 
    small * PRICE_SMALL + 
    large * PRICE_LARGE

    orders.push({
        id: orders.length + 1,
        small,
        large,
        total,
        date: new Date()
    })

    res.json({
        message: "Zamówienie przyjęte",
        zamówienie: {
            małe_miody: small,
            duże_miody: large
        },
        cena: total + " zł"
    })
})
app.listen(3000,() => {
    console.log("Serwer działa na porcie 3000")
})