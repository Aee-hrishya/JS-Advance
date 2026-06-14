const express = require('express');
const { Worker } = require('worker_threads')

const app = express();
const port = process.env.PORT || 5000;
const THREAD_COUNT = 3;

app.get('/non-blocking', (req, res) => {
    res.status(200).send('This page is non-blocking')
})

app.get('/blocking', (req, res) => {
    const worker = new Worker("./worker.js");

    worker.on("message", (result) => {
        res.status(200).send('Result is ' + result)
    })

    worker.on("error", (err) => {
        res.status(400).send('An error occured: ' + err)
    })

    // res.status(200).send('This page is blocking, ' + result)
})

app.listen(port, () => {
    console.log('App listening on Port 5000')
})