module.exports = (app) => {
    const users = require('../controllers/user.controller.js');

    // Create a new User
    app.post('/user', users.create);

    // Retrieve all Users
    app.get('/user', users.findAll);

    // Retrieve a single User with id
    app.get('/user/:id', users.findOne);

    // Update a User with id
    app.patch('/user/:id', users.update);

    // Delete a User with id
    app.delete('/user/:id', users.delete);
}
