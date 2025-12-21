const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/Mice2025');
const Mouse = mongoose.model('Mouse', { name: String });
const Mice = new Mouse({ name: 'Logitech' });
Mice.save().then(() => console.log('click'));
