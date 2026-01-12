// lets build something from what we have learnt 

// this creates a model for Address to be used 
type Address = {
    street:string
    state:string
    house_number: number
    countrycode:number
    country_name:string


}
// create a person Object with the neccessary stuff we have their 
// this is a model for a person to be used 

type Person = {
    name:string 
    age:number
    country:string
    address:Address
    isGraduate:boolean
    isemployed?:boolean 
}

let name:string= 'paulfidelis '
let userage:number = 32
let isGraduate:boolean = false 
let isemployed:boolean = true
let address:Address = {
    street: "ibra oland street ",
    state: "lagos main",
    house_number: 5,
    countrycode: 234,
    country_name: "Nigeria "
}


// this is like creating anotrhet array just like a container to contained all the created users in a for of an array , and we can do more stuff in it 
let allUsers:Person[] = [

]
// this function crerate the user using the person model that is well structured in type script 

function createUser(user:Person){
// this adds to the user by making use of the push method for an array     
allUsers.push(user)
// this returns the  users created 
return user
    
}

// this is just a use case to make use of the model but was being used in the create user 

let user1 = {
    name: "Belligham Doe ",
    age: 33,
    country: "Nigeria",
    address: {
        street: "ibadan rando",
        state: "Oyo State ",
        house_number: 4,
        countrycode: 234,
        country_name: "Nigeria"
    },
    isGraduate: true,
    isemployed: true
}


// likewise this is the use case for creating another user 

let userone = {
     name: "John Doe ",
    age: 93,
    country: "Nigeria",
    address: {
        street: "lagos Island ",
        state: "Lagos State  ",
        house_number: 45,
        countrycode: 234,
        country_name: "Nigeria"
    },
    isGraduate: false,
    isemployed: true

}
 let usertwo = {
    name: " Bill Madisson ",
    age: 53,
    country: "Brazil",
    address: {
        street: "Island ",
        state: " louis wattons State  ",
        house_number: 5,
        countrycode: 284,
        country_name: "Brazil"
    },
    isGraduate: true,
    
 }


// this is the usage of the method 

createUser(user1)
createUser(userone)
createUser(usertwo)



//console.log(`this are all the users in the list of arrays `)

// this prints to the terminal the created users 



//console.log(allUsers.length)
//console.log(allUsers)

let bestSong:string = Math.floor((Math.random() * 100 )) < 50 ? "chain of fools " : "Respect"


//console.log(` the best song ever is  ${bestSong} `)

let strangeName = "paul fidelis obafemi adewale "
console.log(strangeName.split(" ").reverse().join(" "))
