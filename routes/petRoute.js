const express= require('express')
const petController = require('../controllers/petController')

const petRoute =express.Router()

petRoute.get('/allPets',petController.getAllPets)
petRoute.get('/pet/:id',petController.getPet)
petRoute.delete('/pets/:id',petController.deleteAPet)
petRoute.post('/pets',petController.addAPet)
petRoute.put('/pets/:id',petController.updateAPet)



module.exports = petRoute