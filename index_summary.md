# TypeScript Pizza Order System: Complete Learning Guide

This is a **complete mini-project** that teaches you TypeScript from basics to building real applications. Follow along, practice each section, and you'll be ready to build your own projects!

---

## **🎯 WHAT YOU'LL LEARN**

1. How to define custom types for real-world objects
2. How to build CRUD operations (Create, Read, Update, Delete)
3. How to handle errors safely
4. How to work with different data types
5. How to build a complete working system

---

## **📚 SECTION 1: FOUNDATION - Understanding Data Structures**

### **Step 1: Defining Your Data Models**

Think of `type` as creating a **blueprint** for objects. Just like a house blueprint shows what rooms are required, types show what properties are required.

```typescript
type Pizza = {
    id: number        // Unique identifier (like a product code)
    name: string      // Pizza name (e.g., "Pepperoni")
    price: number     // Price in dollars/naira
}
```

**Why this matters:**
- Without types, you might create a pizza with `{nam: "Cheese", pric: 10}` (typos!)
- TypeScript catches these errors **before** you run the code
- Your IDE will suggest properties as you type

**Practice Exercise:**
```typescript
// Try creating your own type for a Book
type Book = {
    id: number
    title: string
    author: string
    pages: number
}
```

---

### **Step 2: Advanced Type - Restricting Values**

```typescript
type Order = {
    id: number
    pizza: Pizza                                      // Nested type!
    status: "completed" | "pending" | "delivered"    // Only these 3 values allowed
}
```

**Breaking it down:**
- `pizza: Pizza` - The order contains a full Pizza object (not just a name)
- `status: "completed" | "pending" | "delivered"` - This is a **union of literal types**
  - Can ONLY be one of these three exact strings
  - Prevents bugs like `status: "finish"` or `status: "done"`

**Real-world benefit:**
```typescript
// ❌ This will ERROR (TypeScript catches it):
let order: Order = {
    id: 1,
    pizza: somePizza,
    status: "shipped"  // Error! "shipped" is not allowed
}

// ✅ This works:
let order: Order = {
    id: 1,
    pizza: somePizza,
    status: "pending"  // Correct!
}
```

**Practice Exercise:**
```typescript
// Create a type for a TrafficLight
type TrafficLight = {
    id: number
    location: string
    currentColor: "red" | "yellow" | "green"  // Only these allowed
}
```

---

## **📚 SECTION 2: SETTING UP YOUR DATA (The Database)**

### **Step 3: ID Management - Auto-Incrementing**

```typescript
let nextPizzaId = 1
let nextOrderId = 1
```

**What's happening:**
- These are **counters** that ensure every pizza and order gets a unique ID
- Every time you create a new item, you increment the counter
- Just like how databases generate unique IDs automatically

**Example:**
```typescript
// First pizza: id = 1, nextPizzaId becomes 2
// Second pizza: id = 2, nextPizzaId becomes 3
// Third pizza: id = 3, nextPizzaId becomes 4
```

---

### **Step 4: Creating Your "Database" (Arrays)**

```typescript
const menu: Pizza[] = [
    {id: nextPizzaId++, name: "Marina", price: 800},
    {id: nextPizzaId++, name: "bread", price: 900},
    {id: nextPizzaId++, name: "fufu", price: 100}
]
```

**Understanding `nextPizzaId++`:**
- `++` means "add 1"
- **Post-increment** (`nextPizzaId++`): Use current value, THEN add 1
  - First pizza gets id=1, then nextPizzaId becomes 2
  - Second pizza gets id=2, then nextPizzaId becomes 3

**Visual breakdown:**
```
Before: nextPizzaId = 1
First pizza: {id: 1, ...}    → nextPizzaId is now 2
Second pizza: {id: 2, ...}   → nextPizzaId is now 3
Third pizza: {id: 3, ...}    → nextPizzaId is now 4
```

**Other important data:**
```typescript
let cashInRegister = 100           // Starting cash (revenue tracker)
const orderQueue: Order[] = []      // Empty array to store orders
```

---

## **📚 SECTION 3: BUILDING FEATURES (CRUD Operations)**

### **Step 5: CREATE - Adding New Pizzas**

```typescript
function addMorePizza(pizzaObj: Pizza): void {
    pizzaObj.id = nextPizzaId++     // Assign new unique ID
    menu.push(pizzaObj)              // Add to menu array
}
```

**Breaking it down:**
- **Parameter**: `pizzaObj: Pizza` - Must be a valid Pizza object
- **Return type**: `:void` - Function doesn't return anything (just does an action)
- **What it does**:
  1. Overwrites the ID with a new unique one
  2. Adds the pizza to the menu

**Why `:void`?**
- Use `void` when a function performs an action but doesn't give back a value
- Like saving a file - you do it, but don't need a response

**How to use:**
```typescript
addMorePizza({id: 0, name: "Margherita", price: 15})
// The id:0 gets replaced with the next unique ID
```

**Practice Exercise:**
```typescript
// Create a function to add books to a library
let nextBookId = 1
const library: Book[] = []

function addBook(book: Book): void {
    book.id = nextBookId++
    library.push(book)
}
```

---

### **Step 6: CREATE - Placing Orders (Complex Logic)**

```typescript
function placeOrder(pizzaName: string): Order | undefined {
    // Step 1: Find the pizza in the menu
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName) 

    // Step 2: Error handling - pizza not found
    if (!selectedPizza) {
        console.error(`Error: ${pizzaName} does not exist in the menu`)
        return  // Exit early (returns undefined)
    }
    
    // Step 3: Update cash register
    cashInRegister += selectedPizza?.price
    
    // Step 4: Create new order
    const newOrder: Order = { 
        id: nextOrderId++,  
        pizza: selectedPizza, 
        status: 'completed' 
    }
    
    // Step 5: Add to order queue
    orderQueue.push(newOrder)
    
    // Step 6: Return the order
    return newOrder
}
```

**Deep dive into each part:**

**Part 1: Array.find()**
```typescript
const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName)
```
- `.find()` searches through the array
- Returns the **first matching item** OR `undefined` if nothing matches
- `pizzaObj => pizzaObj.name === pizzaName` is an **arrow function** (condition to match)

**Part 2: Return Type `Order | undefined`**
```typescript
function placeOrder(pizzaName: string): Order | undefined
```
- This function might succeed (return Order) OR fail (return undefined)
- `|` means "OR" - **union type**
- Forces you to handle both cases when calling the function

**Part 3: Optional Chaining `?.`**
```typescript
cashInRegister += selectedPizza?.price
```
- `?.` safely accesses properties that might not exist
- If `selectedPizza` is undefined, the whole expression becomes undefined (no crash)
- **Without `?.`**: `selectedPizza.price` would crash if selectedPizza is undefined

**Part 4: Early Return Pattern**
```typescript
if (!selectedPizza) {
    console.error(`Error: ${pizzaName} does not exist in the menu`)
    return  // Exits the function immediately
}
```
- Handles errors early and exits
- Prevents the rest of the code from running with bad data
- **Clean code practice**: Fail fast and clearly

**How to use:**
```typescript
const order = placeOrder("chicken peeper pizza")

// Now you MUST check if order exists
if (order) {
    console.log("Order placed:", order)
} else {
    console.log("Order failed")
}
```

---

### **Step 7: UPDATE - Completing Orders**

```typescript
function completeOrder(orderId: number): Order | undefined {
    // Find the order
    const order = orderQueue.find(order => order.id === orderId)
    
    // Handle not found
    if (!order) {
        console.error(`Order ${orderId} not found`)
        return
    }
    
    // Update status
    order.status = 'completed'
    
    return order
}
```

**Key concept: Mutation**
- `order.status = 'completed'` **changes** the original order object
- The change persists in the `orderQueue` array
- This is a **reference** - not a copy

**Visual example:**
```
Before: orderQueue = [{id:1, status:'pending', ...}]
After completeOrder(1): orderQueue = [{id:1, status:'completed', ...}]
```

---

### **Step 8: READ - Flexible Search (Most Advanced)**

```typescript
function getPizzaDetails(identifier: string | number): Pizza | undefined {
    if (typeof identifier === "string") {
        return menu.find(pizza => pizza.name.toLowerCase() === identifier.toLowerCase())
    } else {
        return menu.find(pizza => pizza.id === identifier)
    }
}
```

**Advanced concepts explained:**

**1. Union Type Parameter**
```typescript
identifier: string | number
```
- Function accepts EITHER a string (name) OR a number (id)
- One function, two behaviors!

**2. Type Narrowing**
```typescript
if (typeof identifier === "string") {
    // TypeScript KNOWS identifier is a string here
    identifier.toLowerCase()  // This is safe
} else {
    // TypeScript KNOWS identifier is a number here
    pizza.id === identifier  // This is safe
}
```
- `typeof` checks the actual type at runtime
- TypeScript narrows down the type in each block
- **Prevents errors** like calling `.toLowerCase()` on a number

**3. Case-Insensitive Search**
```typescript
pizza.name.toLowerCase() === identifier.toLowerCase()
```
- Converts both to lowercase before comparing
- "PIZZA" matches "pizza" matches "PiZzA"
- Better user experience!

**How to use:**
```typescript
// Search by name
const pizza1 = getPizzaDetails("Marina")

// Search by ID
const pizza2 = getPizzaDetails(5)

// Both work with the same function!
```

---

## **📚 SECTION 4: PUTTING IT ALL TOGETHER**

### **Step 9: Using the System**

```typescript
// Add pizzas to menu
addMorePizza({id: nextPizzaId++, name: "chicken peeper pizza", price: 12})
addMorePizza({id: nextPizzaId++, name: "Turkey peeper pizza", price: 12})
addMorePizza({id: nextPizzaId++, name: "Beef peeper pizza", price: 12})

// Place an order
placeOrder('chicken peeper pizza')

// Complete the order
completeOrder(1)

// Check the results
console.log("menu", menu)
console.log("cash in register", cashInRegister)
console.log("Order Queue", orderQueue)
console.log(getPizzaDetails(5))
```

**What happens step by step:**

1. **Adding Pizzas**: Menu grows from 3 items to 9 items
2. **Placing Order**: 
   - Finds "chicken peeper pizza"
   - Adds its price to cashInRegister
   - Creates order with id=1
3. **Completing Order**: Changes order #1 status to "completed"
4. **Logging Results**: See the final state of everything

---

## **🎓 COMPREHENSIVE LEARNING GUIDE**

### **TypeScript Concepts Mastered**

| Concept | What It Does | Why It Matters |
|---------|-------------|----------------|
| **Type Aliases** | Create custom types | Reusable, clear code structure |
| **Union Types** | Variable can be multiple types | Flexible, safe functions |
| **Literal Types** | Restrict to specific values | Prevent invalid data |
| **Optional Chaining** | Safe property access | Prevents crashes |
| **Type Narrowing** | Check types at runtime | Handle different types safely |
| **Void** | Function returns nothing | Clear intent for side effects |
| **Array Types** | Typed collections | Consistent data structures |

---

### **Programming Patterns Learned**

**1. CRUD Operations**
- **C**reate: `addMorePizza`, `placeOrder`
- **R**ead: `getPizzaDetails`
- **U**pdate: `completeOrder`
- **D**elete: Not implemented (practice exercise!)

**2. Error Handling**
```typescript
if (!found) {
    console.error("Error message")
    return  // Early exit
}
```

**3. Data Validation**
- TypeScript prevents wrong types
- Literal unions prevent wrong values
- Find operations check existence

**4. State Management**
- Global arrays hold data
- Functions modify state
- Counters generate unique IDs

---

## **🚀 PRACTICE PROJECTS TO BUILD**

### **Beginner Projects**

**1. Todo List Manager**
```typescript
type Todo = {
    id: number
    task: string
    status: "pending" | "completed"
    priority: "low" | "medium" | "high"
}

// Functions to build:
// - addTodo(task, priority)
// - completeTodo(id)
// - deleteTodo(id)
// - getTodosByPriority(priority)
```

**2. Student Grade Tracker**
```typescript
type Student = {
    id: number
    name: string
    grade: number
}

// Functions to build:
// - addStudent(name, grade)
// - updateGrade(id, newGrade)
// - getAverageGrade()
// - getTopStudents(count)
```

### **Intermediate Projects**

**3. Library Management System**
```typescript
type Book = {
    id: number
    title: string
    author: string
    isAvailable: boolean
}

type Member = {
    id: number
    name: string
    borrowedBooks: Book[]
}

// Functions to build:
// - addBook(title, author)
// - borrowBook(memberId, bookId)
// - returnBook(memberId, bookId)
// - searchBooks(query: string | number)
```

**4. Shopping Cart**
```typescript
type Product = {
    id: number
    name: string
    price: number
    stock: number
}

type CartItem = {
    product: Product
    quantity: number
}

// Functions to build:
// - addToCart(productId, quantity)
// - removeFromCart(productId)
// - calculateTotal()
// - checkout()
```

### **Advanced Project**

**5. Social Media Post System**
```typescript
type User = {
    id: number
    username: string
    followers: number
}

type Post = {
    id: number
    author: User
    content: string
    likes: number
    status: "draft" | "published" | "archived"
}

// Functions to build:
// - createPost(userId, content)
// - publishPost(postId)
// - likePost(postId)
// - getUserPosts(userId)
// - getPopularPosts(minLikes)
```

---

## **💡 KEY TAKEAWAYS FOR BUILDING PROJECTS**

### **1. Start with Types**
Always define your data structures first:
```typescript
// Define WHAT you're working with
type MyData = { ... }

// Then build functions that use it
function processData(data: MyData) { ... }
```

### **2. Use Union Types for Flexibility**
```typescript
// Functions that accept multiple types
function search(query: string | number) { ... }

// Functions that might fail
function find(id: number): Item | undefined { ... }
```

### **3. Handle Errors Early**
```typescript
function doSomething(id: number) {
    const item = findItem(id)
    
    if (!item) {
        console.error("Not found")
        return  // Exit early!
    }
    
    // Safe to use item here
}
```

### **4. Keep State Organized**
```typescript
// Counters for IDs
let nextId = 1

// Arrays for collections
const items: Item[] = []

// Variables for tracking
let totalRevenue = 0
```

### **5. Write Small, Focused Functions**
Each function should do ONE thing well:
- ✅ `addPizza()` - adds a pizza
- ✅ `findPizza()` - finds a pizza
- ❌ `addAndFindPizza()` - does too much!

---

## **🎯 NEXT STEPS**

1. **Copy this code** and run it in a TypeScript playground
2. **Add console.logs** everywhere to see what's happening
3. **Modify the code** - change prices, add properties, break things!
4. **Build one practice project** from the list above
5. **Add more features** - what about discounts? Special offers?

**Remember:** The best way to learn is by **building**. Start small, make mistakes, and gradually increase complexity!