
import 'dotenv/config'
import app from './src/app.js'

const PORT = process.env.PORT || 8000
import connectDb from './src/config/database.js'
connectDb()

app.listen(PORT, () => {
    console.log(`Server is Connected on port ${PORT}`)
})