- 1️⃣ **What is the difference between var, let, and const?**

  **Answer:**  
  In JavaScript, var, let, and const define how variables behave regarding scope and reassignment. var is function-scoped and can be redeclared, which often leads to bugs; let and const are block-scoped, meaning they only exist within the curly braces where they are defined. The key difference between the two is that let allows you to reassign a value later, while const creates a permanent reference that cannot be reassigned.

- 2️⃣ **What is the spread operator (...)?**

  **Answer:**  
  The spread operator, represented by three dots (...), is a tool used to expand or "unpack" elements from an iterable, like an array or an object. It is most commonly used to create shallow copies of data or to merge multiple arrays and objects into one without modifying the original source.

- 3️⃣ **What is the difference between map(), filter(), and forEach()?**

  **Answer:**  
  Regarding array methods, forEach(), map(), and filter() serve different purposes during iteration. forEach() simply executes a function for every item in an array but returns nothing. map() creates a brand-new array by transforming every element of the original. filter() also creates a new array, but it only includes elements that meet a specific logical condition.

- 4️⃣ **What is an arrow function?**

  **Answer:**  
  An arrow function is a compact alternative to the traditional function expression. Beyond just being shorter to write, arrow functions do not have their own this context; instead, they inherit this from the surrounding code, which makes them particularly useful for handling events or callbacks in object-oriented programming.

- 5️⃣ **What are template literals?**

  **Answer:**  
  Template literals are string literals that use backticks instead of single or double quotes. They provide a much cleaner way to handle strings by allowing for multi-line text and "string interpolation," where you can embed variables or expressions directly into the text using the ${variable} syntax.
