# TypeScript Code Explanation: From Basic to Advanced

This code demonstrates fundamental TypeScript concepts progressively. Let me break it down from basic to advanced levels.

## **BASIC LEVEL**

### 1. **Basic Type Annotations**
```typescript
let userName:string = "Bob"
let numberOfWheel:number = 4
let isStudent:boolean = true
```
- **Type annotations** tell TypeScript what kind of data a variable can hold
- `string` for text, `number` for numbers, `boolean` for true/false
- This prevents accidentally assigning wrong types (e.g., `userName = 123` would error)

### 2. **Type Aliases**
```typescript
type Food = string 
let favouriteFood: Food = "Pizza"
```
- `type` keyword creates a **custom type alias**
- `Food` is now an alias for `string`
- Makes code more readable and maintainable

### 3. **Object Types**
```typescript
type Address = {
    street:string
    city:string 
    country:string 
}
```
- Defines the **structure** of an object
- Each property has a specific type
- TypeScript will error if you miss a required property

## **INTERMEDIATE LEVEL**

### 4. **Optional Properties**
```typescript
type Person ={
    name:string
    age:number
    country:string
    isStudent:boolean
    address?: Address  // ← Optional (note the ?)
}
```
- The `?` makes `address` **optional**
- Objects can be valid Person types with or without the address property

### 5. **Optional Chaining**
```typescript
function displayPerson (person:Person){
    console.log(`this is the person ${person.name} and ${person.address?.street}`)
}
```
- `address?.street` uses **optional chaining**
- If `address` is undefined, it returns undefined instead of throwing an error
- Prevents crashes when accessing nested properties

### 6. **Array Types**
```typescript
let nums:number[] = [1,2,3,4,5,6,6,7]
let people: Person[] = [person, person2]
```
- `number[]` means "array of numbers"
- `Person[]` means "array of Person objects"

### 7. **Generic Array Syntax**
```typescript
let name: Array<string> = ["Bob", "paul", "Tunde"]
```
- Alternative syntax using **generics**: `Array<string>`
- Functionally identical to `string[]`
- Generics (`<T>`) are reusable type parameters

## **ADVANCED LEVEL**

### 8. **Literal Types**
```typescript
let name1 :'BOB' ='BOB'
//name1 = 'tayo' // ← This will give error 
```
- **Literal types** restrict a variable to a specific value
- `name1` can ONLY be the string `'BOB'`, nothing else
- Useful for constants that should never change

### 9. **Union Types**
```typescript
type UserRoles = "admin" | "guest" | "member"
let peterRole:UserRoles = "member"
```
- The `|` (pipe) creates a **union type**
- `UserRoles` can be one of three specific strings
- Acts like an enum, limiting possible values
- Prevents typos and invalid values

### 10. **Complex Type Composition**
```typescript
type User = {
    id: number
    username:string
    role:UserRoles  // ← Using another custom type
}
```
- Types can reference other types
- Creates complex, nested type structures
- Promotes code reusability

### 11. **Function Return Type Annotations**
```typescript
function fetchUserDetails(username:string) : User {
    const user = users.find(user => user.username === username)
    if(!user){
        throw new Error(`user with username ${username} not found `)
    }
    return user
}
```
- `: User` specifies the **return type**
- TypeScript verifies the function actually returns a User
- Makes function contracts explicit

### 12. **Union Return Types**
```typescript
function fetchUserId(id:number) : User | undefined {
    const user = users.find(user => user.id === id)
    if(!user){
        console.log(`user with id ${id} not found `)
    }
    return user 
}
```
- Returns `User | undefined` (union type)
- Function might return a User OR undefined
- Caller must handle both possibilities (type narrowing)

### 13. **Any Type (Anti-pattern)**
```typescript
let value:any = 1 
// value.toUpperCase() // ← Won't throw error during compilation
```
- `any` **disables type checking**
- Should be avoided in production code
- Defeats the purpose of using TypeScript
- Only use when absolutely necessary (e.g., gradual migration from JavaScript)

### 14. **Practical Application: CRUD Operations**
```typescript
function updateUserID(id:number, update:User){
   const foundUser = users.find(user=>user.id === id)
   if(!foundUser){
    console.error(" user not found ")
    return 
   }
   Object.assign(foundUser,update)
}

function createUser (user:User) {
    users.push(user)
    return `user created successfully ${user.username}`
}
```
- Demonstrates **type-safe CRUD operations**
- Function parameters are typed
- TypeScript prevents passing wrong data structures

## **KEY CONCEPTS SUMMARY**

1. **Type Safety**: Catch errors at compile-time, not runtime
2. **Type Inference**: TypeScript often infers types automatically
3. **Type Narrowing**: Checking types with `if` statements helps TypeScript understand code flow
4. **Composition**: Building complex types from simpler ones
5. **Union Types**: Variables that can be multiple types
6. **Optional Properties/Chaining**: Handle undefined values gracefully

This code progresses from simple type annotations to complex type compositions, demonstrating TypeScript's power in creating robust, maintainable applications.