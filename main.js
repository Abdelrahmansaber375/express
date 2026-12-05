//Coding Questions
// 1
// The event loop is what allows Node.js to perform non-blocking I/O operations 
// 2
// Libuv is a multi-platform C library that provides Node.js with its asynchronous I/O capabilities. 
// the rolse;
// 1]Managing the Event Loop
// 2]Providing the Thread Pool
// 3]Abstracting OS Differences
// 3
// Node.js offloads async tasks to Libuv so the main thread stays free. 
// Network requests are handed over to the OS kernel, while heavier tasks like file operations or crypto go to Libuv's background Thread Pool.
//  Once a task finishes, its callback goes to the Event Queue to wait for execution.
//4
//  Call Stack: Executes synchronous JavaScript code one function at a time (LIFO).
//  Event Queue: Holds callbacks from completed async operations in a waiting line (FIFO) until the Call Stack is clear.
//  Event Loop: Checks if the Call Stack is empty and moves the next callback from the Event Queue into the Call Stack to run.
//5
// The Thread Pool is a set of background worker threads (4 by default) managed by Libuv to handle blocking

//6
// Blocking code runs synchronously on the main thread, forcing Node.js to stop and wait until that operation finishes before moving on.
// Non-blocking code is sent to the background (Libuv/OS) right away, allowing the main thread to keep running other code and process the result later via a callback or Promise.

// // // // PART 2
// 1
// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// app.use(express.json());

// const FILE_PATH = path.join(__dirname, 'users.json');

// // Helper function to read data from users.json
// function readUsers() {
//   if (!fs.existsSync(FILE_PATH)) {
//     fs.writeFileSync(FILE_PATH, JSON.stringify([], null, 2));
//   }
//   const data = fs.readFileSync(FILE_PATH, 'utf-8');
//   return JSON.parse(data || '[]');
// }

// // Helper function to write data to users.json
// function writeUsers(users) {
//   fs.writeFileSync(FILE_PATH, JSON.stringify(users, null, 2));
// }
// //
// app.post('/user', (req, res) => {
//   const { name, age, email } = req.body;
//   const users = readUsers();

//   // Check if email already exists
//   const emailExists = users.some((user) => user.email === email);
//   if (emailExists) {
//     return res.status(400).json({ message: 'Email already exists.' });
//   }

//   // Generate an ID and add the new user
//   const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
//   const newUser = { id: newId, name, age, email };

//   users.push(newUser);
//   writeUsers(users);

//   return res.status(201).json({ message: 'User added successfully.' });
// });



// // // 2

// app.patch('/user/:id', (req, res) => {
//   const userId = parseInt(req.params.id, 10);
//   const { name, age, email } = req.body;
//   const users = readUsers();

//   const userIndex = users.findIndex((user) => user.id === userId);
//   if (userIndex === -1) {
//     return res.status(404).json({ message: 'User ID not found.' });
//   }

//   // Track which field is updated to match the exact output format
//   let updatedField = 'data';

//   if (name !== undefined) {
//     users[userIndex].name = name;
//     updatedField = 'name';
//   }
//   if (age !== undefined) {
//     users[userIndex].age = age;
//     updatedField = 'age';
//   }
//   if (email !== undefined) {
//     users[userIndex].email = email;
//     updatedField = 'email';
//   }

//   writeUsers(users);

//   return res.status(200).json({ message: `User ${updatedField} updated successfully.` });
// });

// app.listen(3000, () => {
//   console.log('Server running on port 3000');
// });

// // 3
// app.delete(['/user', '/user/:id'], (req, res) => {
//   // Retrieve ID from params first, or fall back to request body
//   const rawId = req.params.id || req.body.id;
//   const userId = parseInt(rawId, 10);

//   if (!userId) {
//     return res.status(400).json({ message: 'User ID is required.' });
//   }

//   const users = readUsers();
//   const userIndex = users.findIndex((user) => user.id === userId);

//   if (userIndex === -1) {
//     return res.status(404).json({ message: 'User ID not found.' });
//   }

//   // Remove the user and update users.json
//   users.splice(userIndex, 1);
//   writeUsers(users);

//   return res.status(200).json({ message: 'User deleted successfully.' });
// });


// // 4
// app.get('/user/getByName', (req, res) => {
//   const { name } = req.query;

//   if (!name) {
//     return res.status(400).json({ message: 'Name query parameter is required.' });
//   }

//   const users = readUsers();
//   const user = users.find(
//     (u) => u.name.toLowerCase() === name.toLowerCase()
//   );

//   if (!user) {
//     return res.status(404).json({ message: 'User name not found.' });
//   }

//   return res.status(200).json(user);
// });


// // 5
// app.get('/user', (req, res) => {
//   const users = readUsers();
//   return res.status(200).json(users);
// });
// // 6
// app.get('/user/filter', (req, res) => {
//   const minAge = parseInt(req.query.minAge, 10);

//   if (isNaN(minAge)) {
//     return res.status(400).json({ message: 'Valid minAge query parameter is required.' });
//   }

//   const users = readUsers();
//   const filteredUsers = users.filter((user) => user.age >= minAge);

//   if (filteredUsers.length === 0) {
//     return res.status(404).json({ message: 'no user found' });
//   }

//   return res.status(200).json(filteredUsers);
// });
// // 7
// app.get('/user/:id', (req, res) => {
//   const userId = parseInt(req.params.id, 10);
//   const users = readUsers();

//   const user = users.find((u) => u.id === userId);

//   if (!user) {
//     return res.status(404).json({ message: 'User not found.' });
//   }

//   return res.status(200).json(user);
// });


