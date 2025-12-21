const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/Mouse2025');
var schema = mongoose.Schema({ name: String })
schema.methods.click = function(){
 console.log(this.name + " click on desktop")
}
const Mouse = mongoose.model('Mouse', schema);
const mice = new Mouse({ name: 'Logitech' });
mice.save().then(() => mice.click());
