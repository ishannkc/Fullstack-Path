import { Router} from 'express'
import { getPetById, getPets } from '../controllers/pets.controller'
import { pleaseAuth, validateNumericId } from '../middleware/pets.middleware'

export const petRouter:Router = Router()

petRouter.get('/', pleaseAuth,getPets )

petRouter.get('/:id', pleaseAuth,validateNumericId,  getPetById)