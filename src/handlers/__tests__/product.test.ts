import request from "supertest"
import server from "../../server"

describe("POST /api/products", () => {

    it("should display validation errors", async () => {
        const response = await request(server).post("/api/products").send({})
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("errors")
        expect(response.body.errors).toHaveLength(5)
    })

    it("should validate that the price is grater than zero", async () => {
        const response = await request(server).post("/api/products").send({
            name: "prodcut testing",
            price: -40
        })
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("errors")
        expect(response.body.errors).toHaveLength(1)
    })

    it("should create a new product", async () => {
        const response = await request(server).post("/api/products").send({
            name: "product testing",
            price: 444
        })

        expect(response.status).toBe(201)
        expect(response.body).toHaveProperty("data")

        expect(response.status).not.toBe(404)
        expect(response.body).not.toHaveProperty("errors")
    })
})

describe("GET /api/products", () => {

    it("should check if api/products url exits", async () => {
        const response = await request(server).get("/api/products")
        expect(response.status).not.toBe(404)
    })

    it("GET to JSON response with products", async () => {
        const response = await request(server).get("/api/products")
        expect(response.status).toBe(200)
        expect(response.headers["content-type"]).toMatch(/json/)
        expect(response.body).toHaveProperty("data")
        expect(response.body.data).toHaveLength(1)

        expect(response.body).not.toHaveProperty("errors")
        expect(response.status).not.toBe(404)
    })
})

describe("GET /api/products/:id", () => {
    it("Should return a 404 response for a non-existent product", async () => {
        const productId = 9999
        const response = await request(server).get(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty("error")
        expect(response.body.error).toBe("Producto no encontrado...")
    })

    it("Should check a validate ID in the URL", async () => {
        const response = await request(server).get(`/api/products/not-validate-url`)

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("errors")
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe("El ID no es valido")
    })

    it("Should check if get an object by ID in the URL", async () => {
        const productId = 1
        const response = await request(server).get(`/api/products/${productId}`)

        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty("data")
    })
})

describe("PUT /api/products/:id", () => {
    it("Should check a validate ID in the URL", async () => {
        const response = await request(server).put(`/api/products/not-validate-url`).send({
            name: "GPU ACTUALIZADA",
            price: 5060,
            availability: false
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("errors")
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe("El ID no es valido")
    })

    it("should display validation error messages when updating a products", async () => {
        const response = await request(server).put("/api/products/1").send({})

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("errors")
        expect(response.body.errors).toBeTruthy()
        expect(response.body.errors).toHaveLength(6)

        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty("data")
    })

    it("should validate that the price is greter than 0", async () => {
        const response = await request(server).put("/api/products/1").send({
            name: "GPU ACTUALIZADA",
            price: -5060,
            availability: false
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("errors")
        expect(response.body.errors).toBeTruthy()
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe("Precio no valido")
    })

    it("should return a 404 response for a non-existent product", async () => {
        const productID = 9999
        const response = await request(server).put(`/api/products/${productID}`).send({
            name: "GPU ACTUALIZADA",
            price: 300,
            availability: false
        })

        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty("error")
        expect(response.body.error).toBeTruthy()
        expect(response.body.error).toBe("Producto no encontrado...")
    })

    it("should update an existing product with a valid data", async () => {
        const response = await request(server).put(`/api/products/1`).send({
            name: "GPU ACTUALIZADA",
            price: 300,
            availability: false
        })

        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty("data")

        expect(response.status).not.toBe(404)
        expect(response.body).not.toHaveProperty("errors")
    })
})

describe("PATCH /api/products", () => {
    it("should return a 404 response for a non-existing product", async () => {
        const productId = 9999
        const response = await request(server).patch(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body.error).toBe("Producto no encontrado...")
        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty("data")
    })

    it("should update the product availability", async () => {
        const response = await request(server).patch(`/api/products/1`)

        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty("data")
        expect(response.body.data.availability).toBe(true)

        expect(response.status).not.toBe(400)
        expect(response.status).not.toBe(404)
        expect(response.body).not.toHaveProperty("error")
    })
})

describe("DELETE /api/products/:id", () => {
    it("should check a valid ID", async () => {
        const response = await request(server).delete("/api/products/not-vañodate-url")

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("errors")
        expect(response.body.errors[0].msg).toBe("El ID no es valido")
    })

    it("should return a 404 response for a non-existent product", async () => {
        const productId = 9999
        const response = await request(server).delete(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty("error")
        expect(response.body.error).toBe("Producto no encontrado...")
    })

    it("should delete a product", async () => {
        const response = await request(server).delete(`/api/products/1`)

        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty("data")
        expect(response.body).toHaveProperty("deletedData")
        expect(response.body.data).toBe("Producto Eliminado!")

        expect(response.status).not.toBe(400)
        expect(response.status).not.toBe(404)

    })
})