import 'dotenv/config'
import express from 'express'

import pkg from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const {PrimsaClient} = pkg

const adapter = new PrismaPg({connectionString:process.env.DATABASE_URL})
const prisma = new PrimsaClient({adapter})


const app = express()

app.use(express.json())

const port = 3000

app.get('/', (req,res)=>{
    res.send('Hello World!')
})

app.listen(port, ()=>{
    console.log(`Server Is Running On Port: ${port}`)
})