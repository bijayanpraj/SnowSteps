import { Router } from "express";
import Shoe from "../schema/shoeSchema.js";

let shoeRoute = Router()

shoeRoute
    .route("/")
    .post(async (req, res, next) => {
        try {
            let result = await Shoe.create(req.body) //Shoe.create is the main thing sending/creating the data
            res.status(200).json({
                success: true,
                message: "Shoe created successfully.",
                result: result,
            })
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
            })
        }
    })
    .get(async (req, res, next) => {
        try {
            let result = await Shoe.find()
            res.status(200).json({
                success: true,
                message: "Shoes read successfully.",
                result: result,
            })
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
            })
        }
    })

shoeRoute
    .route("/:id") //localhost:8000/shoe/id
    .get(async (req, res, next) => {
        try {
            let result = await Shoe.findById(req.params.id)
            res.status(200).json({
                success: true,
                message: "Shoe read successfully.",
                result: result,
            })
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
            })
        }
    })
    .patch(async (req, res, next) => {
        try {
            let result = await Shoe.findByIdAndUpdate(req.params.id, req.body, { new: true }) // new:true so postman shows the updated data
            res.status(200).json({
                success: true,
                message: "Shoe updated successfully.",
                result: result,
            })
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
            })
        }
    })
    .delete(async (req, res, next) => {
        try {
            let result = await Shoe.findByIdAndDelete(req.params.id)
            res.status(200).json({
                success: true,
                message: "Shoe deleted successfully.",
                result: result,
            })
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
            })
        }
    })

export default shoeRoute

// localhost:8000/shoe
// post => create a shoe
// get  => all shoes

// localhost:8000/shoe/:id
// get => one shoe
// patch => update shoe
// delete => delete shoe
