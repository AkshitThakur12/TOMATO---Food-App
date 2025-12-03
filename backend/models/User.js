const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    userType: { type: String, required: true, enum: ['chef', 'delivery', 'customer'] },
    restaurantName: { type: String, required: function() { return this.userType === 'chef'; } },
    isActive: { type: Boolean, default: true }, // NEW: For account status
    lastLogin: { type: Date } // NEW: To track user activity
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);

