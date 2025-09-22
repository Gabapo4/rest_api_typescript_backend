import { Router } from "express"
import { body, param } from "express-validator"
import { getProducts, getProductByID, createProduct, updateProduct, updateAvailability, deleteProduct } from "./handlers/product"

import { handleInputErros } from "./middleware"

const router = Router()
/** 
 * @swagger
 * components:
 *        schemas:
 *             Product:
 *                  type: object
 *                  properties: 
 *                       id:
 *                            type: integer
 *                            description: The Product ID
 *                            example: 1
 *                       name:
 *                            type: string
 *                            description: The Product NAME
 *                            example: Monitor Curvo de 49 Pulgadas
 *                       price:
 *                            type: integer
 *                            description: The Product PRICE
 *                            example: 500
 *                       availability:
 *                            type: boolean
 *                            description: The Product AVAILABILITY
 *                            example: true
*/

// Routing
/**
 * @swagger
 * /api/products:
 *   get:
 *        summary: Get a list of products
 *        tags:
 *             - Products
 *        description: Return a list of products
 *        responses:
 *             200:
 *                  description: Successful response
 *                  content:
 *                       application/json:
 *                            schema:
 *                                 type: array
 *                                 items:
 *                                      $ref: '#/components/schemas/Product'
 */
router.get("/", getProducts)

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *        summary: Get a product by ID
 *        tags:
 *             - Products
 *        description: Return a product based on its unique ID
 *        parameters:
 *           - in: path
 *             name: id
 *             description: The ID of the product to retrieve
 *             required: true
 *             schema:
 *                  type: integer
 *        responses:
 *             200:
 *                  description: Succesful Response  
 *                  content:
 *                       application/json:
 *                            schema:
 *                                 $ref: '#/components/schemas/Product'                                
 *             400:
 *                  description: Not Found
 *             404:
 *                  description: Bad Request - Invalid ID
 */
router.get("/:id",
     param("id").isInt().withMessage("El ID no es valido"),
     handleInputErros,
     getProductByID)

/**
 * @swagger
 * /api/products/:
 *   post:
 *        summary: Create a new Product
 *        tags:
 *             - Products
 *        description: Return a new record in the database
 *        requestBody:
 *             required: true
 *             content:
 *                  application/json:
 *                       schema:
 *                            tyoe: object
 *                            properties:
 *                                 name:
 *                                      type: string
 *                                      example: 'Monitor Curvo 49 pulgadas'
 *                                 price:
 *                                      type: number
 *                                      example: 3.99
 *        responses:
 *             201:
 *                  description: Successful Response
 *                  content:
 *                       application/json:
 *                            schema:
 *                                 $ref: '#/components/schemas/Product'
 *             400:
 *                  description: Bad Request - Invalid input data     
 */
router.post("/",
     body("name").notEmpty().isString().withMessage("Error con name"),
     body("price").notEmpty()
          .isNumeric().withMessage("Error con price")
          .custom(value => value > 0).withMessage("Precio no valido"),
     handleInputErros,
     createProduct
)

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *        summary: Updates a product with a user input
 *        tags:
 *             - Products
 *        description: Returns the updated product
 *        parameters:
 *           - in: path
 *             name: id
 *             description: The ID of the product to retrieve
 *             required: true
 *             schema:
 *                  type: integer
 *        requestBody:
 *             required: true
 *             content:
 *                  application/json:
 *                       schema:
 *                            type: object
 *                            properties:
 *                                 name:
 *                                      type: string
 *                                      example: 'Monitor Curvo 49 pulgadas'
 *                                 price:
 *                                      type: number
 *                                      example: 3.99
 *                                 availability:
 *                                      type: boolean
 *                                      example: true
 *        responses:
 *             200:
 *                  description: Successful Response
 *                  content:
 *                       application/json:
 *                            schema:
 *                                 $ref: '#/components/schemas/Product'
 *             400:
 *                  description: Bad Request - Invalid ID or Invalid Input Data
 *             404:
 *                  description: Product Not Found
 */
router.put("/:id",
     param("id").isInt().withMessage("El ID no es valido"),
     body("name").notEmpty().isString().withMessage("Error con name"),
     body("price").notEmpty()
          .isNumeric().withMessage("Error con price")
          .custom(value => value > 0).withMessage("Precio no valido"),
     body("availability").isBoolean().withMessage("Dato no valido..."),
     handleInputErros,
     updateProduct
)

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *        summary: Update Product Availability
 *        tags:
 *             - Products
 *        description: Return the updated Availability
 *        parameters:
 *           - in: path
 *             name: id
 *             description: The ID of the product to retrieve
 *             required: true
 *             schema:
 *                  type: integer
 *        responses:
 *             200:
 *                  description: Successful Response
 *                  content:
 *                       application/json:
 *                            schema:
 *                                 $ref: '#/components/schemas/Product'
 *             400:
 *                  description: Bad Request - Invalid ID 
 *             404:
 *                  description: Product Not Found
 *        
 */
router.patch("/:id",
     param("id").isInt().withMessage("El ID no es valido"),
     handleInputErros,
     updateAvailability)

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *        summary: Delete a Product by ID
 *        tags:
 *             - Products
 *        description: Return a confirmation message
 *        parameters:
 *           - in: path
 *             name: id
 *             description: The ID of the product to delete
 *             required: true
 *             schema:
 *                  type: integer
 *        responses:
 *             200:
 *                  description: Successful Response
 *                  content:
 *                       application/json:
 *                            schema:
 *                                 type: object
 *                                 properties:
 *                                      data:
 *                                           type: string
 *                                           example: 'Producto Eliminado!'
 *                                      deletedData:
 *                                           $ref: '#/components/schemas/Product'                         
 *             400:
 *                  description: Bad Request - Invalid ID 
 *             404:
 *                  description: Product Not Found
 */
router.delete("/:id",
     param("id").isInt().withMessage("El ID no es valido"),
     handleInputErros,
     deleteProduct)

export default router