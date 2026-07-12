// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const mongoose = require("mongoose")
const methodOverride = require('method-override')
const morgan = require('morgan')
const Lexus = require("./models/Lexus")



async function conntectToDB() { //connection to the database
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch (error) {
        console.log("Error Occured", error)
    }
}



conntectToDB() // connect to database



// Middleware
app.use(express.static('public')); //all static files are in the public folder
app.use(express.urlencoded({ extended: false })); // this will allow us to see the data being sent in the POST or PUT
app.use(methodOverride('_method'))
app.use(morgan('dev'))



// Routes go here
app.get('/', async (request, response) => {
    try {
        const allLexuses = await Lexus.find()
        response.render('all-cars.ejs', { Lexuses: allLexuses })
    } catch (e) {
        console.log('ERROR:' + e)
    }
})


app.get('/lexusCars/new', (request, response) => {
    response.render('new-car.ejs')
})

app.post('/lexusCars', async (request, response) => {
    try {
        request.body.isLuxury = Boolean(request.body.isLuxury)
        console.log(request.body)

        const newLexusCar = await Lexus.create({
            name: request.body.name,
            color: request.body.color,
            carType: request.body.carType,
            year: request.body.year,
            price: request.body.price,
            isLuxury: request.body.isLuxury,
        })
        response.redirect('/')
    } catch (e) {
        console.log('ERROR' + e)
    }
})

app.get('/lexusCars/:id', async (request, response) => {
    const foundedLexusCar = await Lexus.findById(request.params.id)
    response.render('car-details.ejs', { lexus: foundedLexusCar })
})

app.get('/lexusCars/:id/edit', async (request, response) => {
    const foundedLexusCar = await Lexus.findById(request.params.id)
    response.render('update-car.ejs', { lexus: foundedLexusCar })

})

app.put('/lexusCars/:id', async (request, response) => {
    request.body.isLuxury = Boolean(request.body.isLuxury)
    const updatedLexus = await Lexus.findByIdAndUpdate(request.params.id, request.body)
    response.redirect(`/lexusCars/${request.params.id}`)
})

app.delete('/lexusCars/:id', async(request, response)=>{
    await Lexus.findByIdAndDelete(request.params.id)
    response.redirect('/')
})



app.listen(3000, () => {
    console.log('App is Running')
}) // listen on port 3000
