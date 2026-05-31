const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');

// difine the person schema

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    } , 

    age: {
        type: Number,
        
         
    },

    email: {
        type: String,
        
    },
    mobile: {
        type: String,
        
    },
    address: {
        type: String,
        required: true
    },
    aadharCardNumber: {
  type: String,
  required: true,
  unique: true
},
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'voter'],
        default: 'voter'
    },
   isVoted: {
  type: Boolean,
  default: false
}


});


const User = mongoose.model('User', userSchema);
module.exports = User;
