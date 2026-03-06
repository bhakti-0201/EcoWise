
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const { type } = require("os");
const { log } = require("console");



app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

//Database connection with mongoDB




//API Creation

app.get("/", (req, res) => {
  res.send("Express App is Running")
})

//Image Storage Engine

const storage = multer.diskStorage({
  destination: './upload/images',
  filename: (req, file, cb) => {
    return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
  }
})

const upload = multer({ storage: storage })
//Creating upload Endpoint for images
app.use('/images', express.static('upload/images')),
  app.post("/upload", upload.single('product'), (req, res) => {
    res.json({
      success: 1,
      image_url: `http://localhost:${port}/images/${req.file.filename}`
    })
  })

//Schema for Products

const Product = mongoose.model("Product", {
  id: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  new_price: {
    type: Number,
    required: true,
  },
  old_price: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  description: {
    type: String,
    required: true,
  },
  available: {
    type: Boolean,
    default: true,
  },
});


//Add product
app.post('/addproduct', async (req, res) => {
  let products = await Product.find({});
  let id;
  if (products.length > 0) {
    let last_product_array = products.slice(-1);
    let last_product = last_product_array[0];
    id = last_product.id + 1;
  }
  else {
    id = 1;
  }
  const product = new Product({
    id: req.body.id,
    name: req.body.name,
    image: req.body.image,
    category: req.body.category,
    new_price: req.body.new_price,
    old_price: req.body.old_price,
    description: req.body.description

  });

  console.log(product);
  await product.save();
  console.log("Saved");
  res.json({
    success: true,
    name: req.body.name,
  })
})
//creating API for deleting Prduct

app.post('/removeproduct', async (req, res) => {
  await Product.findOneAndDelete({ id: req.body.id });
  console.log("Removed");
  res.json({
    success: true,
    name: req.body.name,
  })
})


//Creating API for getting all products
app.get('/allproducts', async (req, res) => {
  let products = await Product.find({});
  console.log("All Products Fatched");
  console.log(products);
  res.send(products);
})

//user model schema

// User model
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  cart: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: { type: Number, default: 1 },
    price: { type: Number, default: 1 }

  }],
  date: {
    type: Date,
    default: Date.now,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
});

const Users = mongoose.model('User', UserSchema);

// Secret key for JWT
const JWT_SECRET = 'secret_ecom';


//endpoint for user registration
//login endpoint





app.post('/signup', async (req, res) => {

  let check = await Users.findOne({ email: req.body.email });
  console.log(JSON.stringify(req.body))
  if (check) {
    return res.status(400).json({ success: false, errors: "existing user found with the same email-id" })
  }
  const user = new Users({
    name: req.body.username,
    email: req.body.email,
    password: req.body.password,
    isAdmin: req.body.isAdmin

  })

  await user.save();

  const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ success: true, token })
})

//login endpoint
app.post('/login', async (req, res) => {
  let user = await Users.findOne({ email: req.body.email });
  if (user) {
    const passCompare = req.body.password === user.password;
    if (passCompare) {
      const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });
      res.json({ success: true, token });
    }
    else {
      res.json({ success: false, errors: "wrong Password" });
    }
  }
  else {
    res.json({ success: false, errors: "Wrong Email Id" });
  }
})

//new collection end point
app.get('/newcollection', async (req, res) => {
  let products = await Product.find({});
  let newcollection = products.slice(1).slice(-8);
  console.log("NewCollection Fetched");
  res.send(newcollection);
})

//Popular in outdoor and garden

app.get('/popularRecreation', async (req, res) => {
  let products = await Product.find({ category: "Recreation" });
  let popular_recreation = products.slice(0, 4);
  console.log("Popular Products Fetched");
  res.send(popular_recreation);
})
//fetch user middleware

const fetchUser = async (req, res, next) => {
  const token = req.header('auth-token');
  if (!token) {
    res.status(401).send({ errors: "Please Authenticate Using Valid Token" })
  }
  else {
    try {
      const data = jwt.verify(token, JWT_SECRET);
      req.user = data.user;
    } catch (error) {
      res.status(401).send({ errors: "Please Authenticate Using Valid Token" })

    }

  }
}


// Middleware to authenticate requests
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};
const checkAdmin = (req, res, next) => {
  // Assuming there's an isAdmin field in user model
  if (!req.user.isAdmin) {
    return res.status(403).send('Admin access required');
  }
  next();
};

//User urls

app.get('/User', authenticateToken, async (req, res) => {
  const user = await Users.findById(req.user.userId);
  if (user) {
    return res.status(200).send(user);

  }
  else {
    return res.status(404).send({ message: 'User not found' });
  }
})


app.post('/cart', authenticateToken, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const user = await Users.findById(req.user.userId);

    const cartItemIndex = user.cart.findIndex(item => item.productId.equals(productId));
    if (cartItemIndex > -1) {
      user.cart[cartItemIndex].quantity += quantity;
    } else {
      user.cart.push({ productId, quantity });
    }

    await user.save();
    const userx = await Users.findById(req.user.userId).populate('cart.productId');

    res.status(200).send(userx.cart);
  } catch (err) {
    res.status(400).send(err);
  }
});
// Change quantity in cart
// Change quantity in cart
app.put('/cart', authenticateToken, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const user = await Users.findById(req.user.userId);

    const cartItemIndex = user.cart.findIndex(item => item.productId.equals(productId));
    if (cartItemIndex > -1) {
      user.cart[cartItemIndex].quantity = Math.max(0, user.cart[cartItemIndex].quantity + quantity);
      if (user.cart[cartItemIndex].quantity === 0) {
        user.cart.splice(cartItemIndex, 1);
      }
      await user.save();
      const userWithCart = await Users.findById(req.user.userId).populate('cart.productId');

      res.status(200).send(userWithCart.cart);
    } else {
      res.status(404).send({ message: 'Product not found in cart' });
    }
  } catch (err) {
    res.status(400).send(err);
  }
});


// Remove product from cart
app.delete('/cart/:productId', authenticateToken, async (req, res) => {
  try {
    const productId = req.params.productId;
    const user = await Users.findById(req.user.userId);

    user.cart = user.cart.filter(item => !item.productId.equals(productId));
    await user.save();
    const userWithCart = await Users.findById(req.user.userId).populate('cart.productId');

    res.status(200).send(userWithCart.cart);
  } catch (err) {
    res.status(400).send(err);
  }
});

// List items in user's cart
app.get('/cart', authenticateToken, async (req, res) => {
  try {
    const user = await Users.findById(req.user.userId).populate('cart.productId');
    res.status(200).send(user.cart);
  } catch (err) {
    res.status(400).send(err);
  }
});
//Empty user cart
app.delete('/cart', authenticateToken, async (req, res) => {
  try {
    const user = await Users.findById(req.user.userId);
    user.cart = [];
    await user.save();
    res.status(200).send({ message: 'Cart cleared' });
  } catch (err) {
    res.status(400).send(err);
  }
});




//Add to cart 

app.post('/addtocart', fetchUser, async (req, res) => {
  console.log("Added", req.body.itemId);
  //get cart item from req body
  //store cart item under user
  //
  let userData = await Users.findOne({ _id: req.user.id });
  userData.cartData[req.body.itemId] += 1;
  await Users.findOneAndUpdate({ _id: req.user.id }, { cartData: userData.cartData });
  res.send("Added")
})

//Remove the product from cartData

app.post('/removeFromcart', fetchUser, async (req, res) => {
  console.log("removed", req.body.itemId);

  let userData = await Users.findOne({ _id: req.user.id });
  if (userData.cartData[req.body.itemId] > 0)
    userData.cartData[req.body.itemId] -= 1;
  await Users.findOneAndUpdate({ _id: req.user.id }, { cartData: userData.cartData });
  res.send("Removed")
})

//get cart data

app.post('/getcart', fetchUser, async (req, res) => {
  console.log("getcart");
  let userData = await Users.findOne({ _id: req.user.id });
  res.json(userData, cartData);
})

//search




app.get('/search', async (req, res) => {
  const { query } = req.query;
  try {
    const regex = new RegExp(query, 'i'); // Case-insensitive search
    const results = await Product.find({
      $or: [
        { name: { $regex: regex } },
        { description: { $regex: regex } },
        // Add more fields as needed
      ]
    });
    console.log(`Search results for query "${query}":`, results);
    res.json(results);
  } catch (error) {
    console.error('Error searching for products:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});



//Order urls

//Create new Order
//List all user orders
//List all orders
//Change order status
//user manage orders


const OrderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  quantity: Number,
  price: Number
});

const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [OrderItemSchema],
  address: String,
  total: Number,
  status: {
    type: String,
    enum: ['created', 'confirmed', 'packaged', 'shipped', 'out for delivery', 'delivered', 'canceled', 'returned'], // Define your status options
    default: 'created'
  },

  statusUpdates: [
    {
      status: {
        type: String,
        enum: ['created', 'confirmed', 'packaged', 'shipped', 'out for delivery', 'delivered', 'canceled', 'returned'], // Define your status options
        required: true
      },
      updatedAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', OrderSchema);

app.post('/order', authenticateToken, async (req, res) => {
  try {
    const { address, paymentMethod, paymentRef, total } = req.body;
    const user = await Users.findById(req.user.userId).populate('cart.productId');

    if (!user.cart.length) return res.status(400).send({ message: 'Cart is empty' });

    const orderItems = user.cart.map(item => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price
    }));

    //const total = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const order = new Order({
      userId: user._id,
      items: orderItems,
      address,
      total,
      paymentMethod,
      paymentRef
    });

    await order.save();
    user.cart = [];
    await user.save();

    res.status(201).send(order);
  } catch (err) {
    res.status(400).send(err);
  }
});

// Update order status (Admin only)
app.put('/order/:id', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).send({ message: 'Order not found' });

    order.status = status;
    order.statusUpdates.push({ status });
    await order.save();

    res.status(200).send(order);
  } catch (err) {
    res.status(400).send(err);
  }
});

// User view their orders
app.get('/orders', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.userId }).populate('items.productId');
    res.status(200).send(orders);
  } catch (err) {
    res.status(400).send(err);
  }
});

// User view their orders
app.get('/orders/admin', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find().populate('items.productId');
    res.status(200).send(orders);
  } catch (err) {
    res.status(400).send(err);
  }
});

// User cancel order if status is below shipped
app.put('/order/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).send({ message: 'Order not found' });

    if (order.userId.toString() !== req.user.userId.toString()) {
      return res.status(403).send({ message: 'Not authorized' });
    }

    if (['shipped', 'out for delivery', 'delivered'].includes(order.status)) {
      return res.status(400).send({ message: 'Order cannot be canceled at this stage' });
    }

    order.status = 'canceled';
    order.statusUpdates.push({ status: 'canceled' });
    await order.save();

    // res.status(200).send(order);
    const orders = await Order.find({ userId: req.user.userId }).populate('items.productId');
    res.status(200).send(orders);
  } catch (err) {
    res.status(400).send(err);
  }
});

// User return order if done within seven days of delivery
app.put('/order/:id/return', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).send({ message: 'Order not found' });

    if (order.userId.toString() !== req.user.userId.toString()) {
      return res.status(403).send({ message: 'Not authorized' });
    }

    const deliveredDate = order.statusUpdates.find(update => update.status === 'delivered')?.date;
    if (!deliveredDate) return res.status(400).send({ message: 'Order has not been delivered' });

    const sevenDaysAfterDelivery = new Date(deliveredDate);
    sevenDaysAfterDelivery.setDate(sevenDaysAfterDelivery.getDate() + 7);

    if (new Date() > sevenDaysAfterDelivery) {
      return res.status(400).send({ message: 'Return period has expired' });
    }

    order.status = 'returned';
    order.statusUpdates.push({ status: 'returned' });
    await order.save();

    res.status(200).send(order);
  } catch (err) {
    res.status(400).send(err);
  }
});





// const database = 'mongodb+srv://bhakti02:Ben10yson@cluster0.i1sc2ow.mongodb.net/EcoWise'
const database = 'mongodb://127.0.0.1:27017/';
const port = 5000

mongoose.connect(database)
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port: ${port}`);
    });
  })
  .catch((error) => console.log(`ERROR: ${error.message}`));