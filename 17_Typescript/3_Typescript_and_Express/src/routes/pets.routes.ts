import { Router} from 'express'
import { getPetById, getPets } from '../controllers/pets.controller'
import { validateNumericId } from '../middleware/pets.middleware'

export const petRouter:Router = Router()

petRouter.get('/', getPets )

petRouter.get('/:id', validateNumericId, getPetById)