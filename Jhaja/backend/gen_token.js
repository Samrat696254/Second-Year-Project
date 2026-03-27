const jwt = require('jsonwebtoken');
require('dotenv').config();

const token = jwt.sign({ id: 11, role: 'customer' }, process.env.JWT_SECRET, { expiresIn: '1h' });
console.log(token);
