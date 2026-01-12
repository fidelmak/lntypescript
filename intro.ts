let userName:string = "Bob"
let numberOfWheel:number = 4
let isStudent:boolean = true

// to create your own type , we make use of type 
type Food = string 
let favouriteFood: Food = "Pizza"

// let say we want to define a object for example 

type Address = {
    street:string
    city:string 
    country:string 

}

type Person ={
    name:string
    age:number
    country:string
    isStudent:boolean
     address?: Address
}
let person:Person = {
    name: "paul",
    age: 32,
    country: "Brazil",
    isStudent: true,
    address: {
        street: "123 obadesida road ",
        city: "Akure",
        country: "Nigeria "
    }
}
let person2:Person = {
    name: "Tunde",
    age: 62,
    country: "Nigeria",
    isStudent: false,
    address: {
        street: "6 Adaranijo somolu",
        city: "lagos",
        country: "Nigeria "
    }
}

// console.log("person 1", person)
// console.log("person 2", person2)
// we can make an object property  optional, just like how we have it in dart and othe type programming language 
function displayPerson (person:Person){
    console.log(`this is the person ${person.name} and ${person.address?.street}`)
}




// dealing with primitive type of array  in TypeScript
let nums:number[] = [1,2,3,4,5,6,6,7]
let people: Person[] = [person, person2]

//console.log(people)


// Using Generic 

let name: Array<string> = ["Bob", "paul", "Tunde"]

// lets talk about literal types 
// lets say when you want ti reasign a new value to a string or creating a new variable 
let name1 :'BOB' ='BOB'
//name1 = 'tayo' this will give error 
// const name1:'BOB' ='Booby' likewise this also 

// we also have unions 
// we make use of this in the aspect when storing user details and do not want a situation whereby , the user will have a free will to 
// input a random stuff or unknown username 
// we can make use of this to define it , just like enum in programming langiage 
type UserRoles = "admin" | "guest" | "member"
//let userRole:UserRoles = "admin"
let peterRole:UserRoles = "member"

// this is how to create a simple and functionla stuff 
// or we can have a type 


type UserRole = {
    name:string
    UserRoles : "admin" | "guest" | "member"

}
let userId = 1

type User = {
    id: number
    username:string
    role:UserRoles
}
let userRole:UserRoles = "admin"
//console.log(userRole)

// adding ids to PIzza 
// we also have type Narrowing 
// be explicit whenever you can 
// funtion return types 


const users:User[] = [
    {id: userId++,
        username: "paulfidelis", role: "admin",
        
    },
     {
        id: userId++,
         username: "fidelis", role: "guest",
         
     },
      {
         id: userId++,
          username: "paul", role: "member",
         
      }
]


function fetchUserDetails(username:string) : User{
    const user = users.find(user => user.username === username)
    if(!user){
        throw new Error(`user with username ${username} not found `)

    }
    return user

}


function fetchUserId(id:number) : User | undefined{
    const user = users.find(user => user.id === id)
    if(!user){
        console.log(`user with id ${id} not found `)

    }
    return user 

}
// specific type in typescripts 
// the any-type 
// lets talk about the any declaration type in typescript 
let value:any = 1 
// this wont rhrow error because of the any declaration i  the type of the value 
// value.toUpperCase()
// its not advisable to make use of any inyour code base because it might save you for the moment but in production its not advisable 
// void return type 

// understanding the utility type 
function updateUserID(id:number, update:User){
   const foundUser =  users.find(user=>user.id === id)
   if(!foundUser){
    console.error(" user not found ")

    return 

   }
   Object.assign(foundUser,update)
}

//updateUserID(2,{ username: "Paul John Pope", role: "admin",
  //      id: userId++})

let user1 = fetchUserId(2)
//console.log(users)
//displayPerson(person2);


console.log(user1)

// creating a function to update a user 

function createUser (user:User) {
    users.push(user)
    return `user created successfully ${user.username}`

}

let newUser:User = {
    id: userId++,
    username: "tunde Perry",
    role: "admin"
}

createUser(newUser)
console.log(users)