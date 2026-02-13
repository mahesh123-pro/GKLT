const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const seedAdmin = async () => {
    try {
        let admin = await User.findOne({ username: 'admin' });
        if (admin) {
            console.log('Admin user check: Admin already exists');
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        admin = new User({
            username: 'admin',
            password: hashedPassword,
            role: 'admin'
        });

        await admin.save();
        console.log('Admin user created successfully: admin / admin123');
    } catch (err) {
        console.error('Seed error:', err.message);
    }
};

module.exports = seedAdmin;
