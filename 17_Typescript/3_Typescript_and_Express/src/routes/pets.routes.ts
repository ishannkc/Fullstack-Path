import { Router} from 'express'
import { getPetById, getPets } from '../controllers/pets.controller'

export const petRouter:Router = Router()

petRouter.get('/', getPets )

petRouter.get('/:id', getPetById)