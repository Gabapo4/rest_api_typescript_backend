import { Request, Response, NextFunction } from "express"
import { check, validationResult } from "express-validator"

export const handleInputErros = (req: Request, res: Response, next: NextFunction) => {
    // Validation
    /*await check("name").notEmpty().isString().withMessage("Error con name").run(req)
    await check("price").notEmpty()
         .isNumeric().withMessage("Error con price")
         .custom(value => value > 0).withMessage("Precio no valido")
         .run(req)*/
    let errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
    next()
}