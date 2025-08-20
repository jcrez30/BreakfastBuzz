const mongoose = require('mongoose');
// Connect to MongoDB (you'll need to add your MongoDB URL here)
mongoose.connect(process.env.MONGODB_URL, { useNewUrlParser: true });
// Define Order schema
const orderSchema = new mongoose.Schema({
 items: [String],
 timestamp: Date
});
// Create Order model
const Order = mongoose.model('Order', orderSchema);
module.exports = async (req, res) => {
 if (req.method === 'POST') {
 const newOrder = new Order({ items: req.body.items, timestamp: new Date() });
 await newOrder.save();
 res.status(200).send('Order placed successfully!');
 } else {
 res.status(405).send('Method not allowed');
 }
};


