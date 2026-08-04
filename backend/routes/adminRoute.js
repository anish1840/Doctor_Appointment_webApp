import express from 'express'
import { addDoctor, adminDashboard, appointmentCancel, appointmentsAdmin } from '../controller/adminController.js'
import { allDoctors, changeAvailability } from '../controller/doctorController.js'
import{loginAdmin} from '../controller/adminController.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'

const adminRouter = express.Router()

adminRouter.post('/add-doctor', authAdmin, upload.single('image'), addDoctor)
adminRouter.post('/login',loginAdmin )
adminRouter.get('/appointments', authAdmin, appointmentsAdmin)
adminRouter.post('/cancel-appointment', authAdmin, appointmentCancel)
adminRouter.get('/dashboard', authAdmin, adminDashboard)
adminRouter.post('/all-doctors', authAdmin, allDoctors)
adminRouter.post('/change-availability', authAdmin, changeAvailability)


export default adminRouter

