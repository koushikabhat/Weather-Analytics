require('dotenv').config();
const jwt = require('jsonwebtoken');

const generateToken = (user) => {


    if(!user || !user.email || !user.name) {
        throw new Error('Invalid user data for token generation');
    }


    const payload = {
        email: user.email,
        name: user.name,
        picture: user.picture
    };


    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });

    return token;
    
};

module.exports = generateToken;


