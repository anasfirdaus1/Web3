
// Import Library
const express = require('express')
const cors = require('cors')
const path = require('path') 

// Membuat Aplikasi Server
const app = express()
const port = 3000

// Mengaktifkan CORS untuk semua request
app.use(cors())
// Mengizinkan server membaca data JSON
app.use(express.json())

app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'index.html'))
})

let mahasiswa = []
let idCounter = 1

app.get('/api/mahasiswa', (req, res)=> {
    res.json(mahasiswa)
})

app.post('/api/mahasiswa', (req, res)=> {
    const dataBaru = {
        id: idCounter++,
        nama: req.body.nama
    }

    mahasiswa.push(dataBaru)
    res.json(dataBaru)
})

app.put('/api/mahasiswa/:id', (req, res)=> {
    const id = parseInt(req.params.id)
    const data = mahasiswa.find(m => m.id === id)

    if (data) {
        data.nama = req.body.nama
        res.json(data)
    } else {
        res.status(404).json({message: "data tidak ditemukan"})
    }
})

app.delete('/api/mahasiswa/:id', (req, res)=> {
    mahasiswa = mahasiswa.filter(m => m.id !== parseInt(req.params.id))
    res.json({message: "data berhasil dihapus"})
})

app.listen(port, () => {
    console.log(`server bejalan di http://localhost:${port}`)
})