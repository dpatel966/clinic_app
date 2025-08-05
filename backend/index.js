const express = require('express')
const path = require('path')
const cors = require('cors')
const dotenv = require('dotenv')
const axios = require('axios')
const fileUpload = require('express-fileupload');


const server = express()

const corsOptions = {
  origin: '*', // Replace with your client URL if needed
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204 // For legacy browser support
};
const { authenticateToken } = require('./middleware/authentication/jwtAuth.js')
const cookieParser = require('cookie-parser')
dotenv.config()

// import routes
const courseRoutes = require('./routers/CourseRouter')
const moduleRoutes = require('./routers/ModuleRouter')
const courseModuleRoutes = require('./routers/CourseModulesRouter')
const questionRoutes = require('./routers/QuestionRouter')
const userRoutes = require('./routers/UserRouter')
const testRoutes = require('./routers/TestRouter')
const adminRoutes = require('./routers/AdminRouter')
const hrFavRoutes = require('./routers/FavouriteRouter')
const bodyParser = require('body-parser');
const candidate = require('./routers/candidateRouter.js');
const education =require('./routers/educationRouter.js');
const experience = require('./routers/experienceRouter.js');
const project = require('./routers/projectRouter.js');
const achievement = require('./routers/achievementRouter.js')

server.use(cors(corsOptions))
server.use(express.json())
server.use(express.urlencoded({ extended: false }))
server.use(fileUpload())

server.use(cookieParser())
server.use(bodyParser.json());
server.use(express.static(path.join(__dirname)))

server.get("/", (request, response) => {
  response.send("CB Student Test Server Running ...... ")
})


//create routes courses
server.use('/api/course', courseRoutes)
// create routes for modules
server.use('/api/module', moduleRoutes)
//coursemodule
server.use('/api/courseModule', courseModuleRoutes)
//questions
server.use('/api/question', questionRoutes)
server.use("/candidate",candidate);
server.use("/education",education);
server.use('/experience',experience);
server.use('/project',project);
server.use('/achieve',achievement)


//user register login
// server.use('/api', (req, res, next) => {
//   authenticateToken(req, result => {
//     if (result.status) next();
//     else res.status(result.code)
//       .json({ msg: 'Invalid or Expire Token !' });
//   });
// });
server.use('/api', userRoutes)
server.use('/api/test', testRoutes)
//admin
server.use('/api/admin', adminRoutes)
server.use('/api/hr', hrFavRoutes)




server.get('/', (req, res) => {
  res.send('Welcome To CodeBetter !')
})

server.all('*', (req, res) => {
  res.status(404).json({ msg: 'Api Not Found !' })
})

const PORT = process.env.PORT || 9091
server.listen(PORT, () => {
  console.log('Server Running at ' + PORT)
  // axios({
  //   url: "http://localhost:7082/register",
  //   method: 'POST',
  //   headers: { "Content-Type": 'application/json' },
  //   data: JSON.stringify({ port: PORT, appurl: 'cbtest', appname: 'CB Test App' })
  // }).then(response => console.log(response.data)).catch(err => console.log(err.message))
})
