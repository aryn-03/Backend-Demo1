import exp from 'express'

//create min- express(Seperate Route)
export const userApp = exp.Router()

//test local in-memory data
let users = []

//Create USER API(req handlers - route)

    //get req handling route(Read users)
    userApp.get('/users', (req, res) => {
        //send users data in response
        res.status(200).json({message:"All users", payload:users}) //message, paylod
    })

    //post req handling route(create user)
    userApp.post('/users', (req, res) => {
        //get user resource from request
        let newUser = req.body
        //insert newUser into users array
        users.push(newUser)
        res.status(201).json({message:"User created"})
    })

    //put req handling route(Read users)
    userApp.put('/users/:id',(req, res) => {
        //get modified user from req
        let modifiedUser = req.body

        //find the user with id exists in array
        let userIndex = users.findIndex(user => user.id === modifiedUser.id)

        //if user not found, send res as "User not found"
        if(userIndex === -1)    {
            res.status(401).json({message:"User not found"})
        }        
        //if user found, then modify the user
        else{
            users[userIndex] = { ...users[userIndex], ...modifiedUser };
            //send res as "User modified"
            res.status(201).json({message:"User modified"})
        }
        
    })

    //read user by id
    userApp.get('/users/:id', (req, res) =>  {
        console.log(req.params)
        //read it from url parameter
        let userId = Number(req.params.id) //returns {}

        //read user by this id
        let user = users.find(userObj => userObj.id === userId)

        if(!user)   {
            return res.status(404).json({message:"user not found"})
        }
        res.status(200).json({message:"user"})
    })
    
    //delete req handling route(Read users)
    userApp.delete('/users/:id', (req, res) => {
        console.log(req.params)

        //read it from url parameter
        let userId = Number(req.params.id) //returns {}

        //read user by this id
        let userIndex = users.findIndex(userObj => userObj.id === userId)

        if(userIndex == -1) {
            return res.status(404).json({message:"user not found"})
        }
        let deletedUser = users.splice(userIndex, 1)
        res.status(200).json({message:"User deleted"})
    })