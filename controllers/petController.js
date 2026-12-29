const pet = require('../models/petSchema')

exports.getAllPets = async (req, res) => {
    try {
        const allPets = await pet.find()
        res.status(200).json({ message: "All pets data fetched", allPets })
    }
    catch (err) {
        res.status(500).json({ message: "Server error", err })
    }
}
exports.getPet = async (req, res) => {
    try {
        const onePet = await pet.findOne(req.params._id)
        res.status(200).json({ message: " pet data fetched", onePet })
    }
    catch (err) {
        res.status(500).json({ message: "Server error", err })
    }
}
exports.deleteAPet = async (req, res) => {
    try {
        const deletePet = await pet.findByIdAndDelete(req.params._id)
        res.status(200).json({ message: " pet data deleted", deletePet })
    }
    catch (err) {
        res.status(500).json({ message: "Server error", err })
    }
}
exports.addAPet = async (req, res) => {
    try {
        const addPet = await pet.create(req.body)
        res.status(200).json({ message: " pet data added", addPet })

    }
    catch (err) {
        res.status(500).json({ message: "Server error", err })
    }
}
exports.updateAPet = async (req, res) => {
    try {
        const updatePet = await pet.findOneAndReplace(req.params._id, req.body, { new: true })
        res.status(200).json({ message: " pet data updated", updatePet })

    }
    catch (err) {
        res.status(500).json({ message: "Server error" + err })
    }
}
