import p1_img from "./product_1.jpg";
import p2_img from "./product_2.jpg";
import p3_img from "./product_3.jpg";
import p4_img from "./product_4.jpg";
import p5_img from "./product_5.jpg";
import p6_img from "./product_6.jpg";
import p7_img from "./product_7.jpg";
import p8_img from "./product_8.jpg";
import p9_img from "./product_9.jpg";
import p10_img from "./product_10.jpg";
 
let all_product = [
{
    "id": 0,
    "Category": "Home and Kitchen",
    "name": "Organic Cotton Reusable Produce Bags",
    "description": "Set of 5 reusable produce bags made from certified organic cotton. Ideal for carrying fruits, vegetables, and bulk items while grocery shopping. Breathable and machine washable.",
    "new_price":1300.00 ,
    "old_price": 1110,
    "image": "http://localhost:5000/images/p1_img.jpg"
  },
  {
    "id": 1,
    "Category": "Home and Kitchen",
    "name": "Bamboo Fiber Dinnerware Set",
    "description": "A 16-piece dinnerware set made from eco-friendly bamboo fiber. Includes dinner plates, salad plates, bowls, and cups. Lightweight, durable, and dishwasher safe.",
    "new_price":2300.00,
    "old_price": 2930 ,
    "image": "http://localhost:5000/images/p2_img.jpg"
  },
  {
    "id": 2,
    "Category": "Home and Kitchen",
    "name": "Glass Food Storage Containers with Bamboo Lids",
    "description": "Set of 6 glass food storage containers with bamboo lids. Perfect for storing leftovers, meal prep, and pantry organization. Leak-proof and microwave safe.",
    "new_price":4200.00,
    "old_price": 2170 ,
    "image": "http://localhost:5000/images/p3_img.jpg"
  },
  {
    "id": 3,
    "Category": "Home and Kitchen",
    "name": "Natural Beeswax Food Wrap",
    "description": "Set of 3 reusable food wraps made from organic cotton and beeswax. An eco-friendly alternative to plastic cling wrap for covering bowls, wrapping sandwiches, and preserving food freshness.",
    "new_price":500.00,
    "old_price": 670 ,
    "image": "http://localhost:5000/images/p4_img.jpg"
  },
  {
    "id": 4,
    "Category": "Home and Kitchen",
    "Product": "Stainless Steel Compost Bin",
    "description": "A countertop compost bin made from high-quality stainless steel. Features a removable inner bucket for easy cleaning and a charcoal filter to neutralize odors. Compact and stylish design.",
    "new_price":300.00,   
    "old_price": 1790 ,
    "image":"http://localhost:5000/images/p5_img.jpg"
  },
  {
    "id": 5,
    "Category": "Home and Kitchen",
    "Product": "Cast Iron Skillet",
    "description": "Pre-seasoned cast iron skillet for versatile cooking on stovetops, ovens, and grills. Retains heat evenly for perfect searing, frying, baking, and sautéing. Durable and long-lasting.",
    "new_price":300.00,    
    "old_price": 2170 ,
    "image":"http://localhost:5000/images/p6_img.jpg"
  },


  {
    "id": 6,
    "name": "Reusable Stainless Steel Water Bottle",
    "description": "Stay hydrated on the go with this eco-friendly, reusable water bottle made from stainless steel.",
    "Category": "Home and Kitchen",
    "new_price": 15.99,
    "old_price": 19.99,
    "image":p7_img
  },
  {
    "id": 7,
    "name": "Organic Cotton Tote Bag",
    "description": "Ditch single-use plastic bags and carry your groceries in style with this organic cotton tote bag.",
    "Category": "Fashion & Accessories",
    "new_price": 12.49,
    "old_price": 14.99,
    "image":p8_img
  },
  {
    "id": 8,
    "name": "Bamboo Toothbrush",
    "description": "Switch to this eco-friendly bamboo toothbrush and reduce plastic waste in your daily routine.",
    "Category": "Personal Care",
    "new_price": 4.99,
    "old_price": 6.99,
    "image":p9_img
  },
  {
    "id": 9,
    "name": "Organic Beeswax Food Wrap",
    "description": "Wrap your food in an eco-friendly way with these reusable organic beeswax food wraps.",
    "Category": "Kitchen & Dining",
    "new_price": 9.99,
    "old_price": 12.99,
    "image": p10_img  
  },
  {
    "id":10,
    "name": "Reusable Silicone Food Storage Bags",
    "description": "Replace single-use plastic bags with these durable and reusable silicone food storage bags.",
    "Category": "Home and Kitchen",
    "new_price": 14.99,
    "old_price": 17.99,
    "image": p11_img
  },
  {
    "id": 11,
    "name": "Biodegradable Bamboo Cutlery Set",
    "description": "Ditch plastic cutlery and opt for this biodegradable bamboo cutlery set for your next picnic or outdoor event.",
    "Category": "Home and Kitchen",
    "new_price": 8.99,
    "old_price": 10.99,
    "image": p12_img
  },
  {
    "id": 12,
    "name": "Organic Cotton Dish Towels",
    "description": "Keep your kitchen clean and eco-friendly with these organic cotton dish towels.",
    "Category": "Home and Kitchen",
    "new_price": 6.49,
    "old_price": 8.99,
    "image": p13_img 
  },
  {
    "id": 13,
    "name": "Eco-Friendly Bamboo Coffee Cup",
    "description": "Enjoy your favorite hot beverages on the go with this eco-friendly bamboo coffee cup.",
    "Category": "Home and Kitchen",
    "new_price": 11.99,
    "old_price": 14.49,
    "image": p14_img},
  {
    "id": 14,
    "name": "Natural Coconut Bowl",
    "description": "Serve your meals in style with these natural coconut bowls, perfect for salads, smoothies, and more.",
    "Category": "Home and Kitchen",
    "new_price": 7.99,
    "old_price": 9.99,
    "image": p15_img  },
  {
    "id": 15,
    "name": "Recycled Paper Notebook",
    "description": "Jot down your thoughts and ideas in this eco-friendly notebook made from recycled paper.",
    "Category": "Stationery & Office Supplies",
    "new_price": 5.49,
    "old_price": 7.99,
    "image": p16_img
  },
  {
    "id": 16,
    "name": "Sustainable Wooden Phone Stand",
    "description": "Keep your phone within reach and reduce desk clutter with this sustainable wooden phone stand.",
    "Category": "Electronics",
    "new_price": 9.99,
    "old_price": 12.99,
    "image": p17_img 
  },
  {
    "id": 17,
    "name": "Reusable Metal Straws",
    "description": "Say no to single-use plastic straws and sip sustainably with these reusable metal straws.",
    "Category": "Home and Kitchen",
    "new_price": 6.99,
    "old_price": 8.49,
    "image": p18_img 
  },
  {
    "id": 18,
    "name": "Solar-Powered Outdoor Lights",
    "description": "Light up your outdoor space with these solar-powered LED lights, perfect for your garden or patio.",
    "Category": "Home & Garden",
    "new_price": 19.99,
    "old_price": 24.99,
    "image": p19_img  
  },
  {
    "id": 19,
    "name": "Natural Wooden Hair Brush",
    "description": "Gently detangle your hair and reduce static with this natural wooden hair brush.",
    "Category": "Personal Care",
    "new_price": 11.49,
    "old_price": 13.99,
    "image": p20_img
  },
  {
    "id": 20,
    "name": "Biodegradable Bamboo Cotton Buds",
    "description": "Clean your ears sustainably with these biodegradable bamboo cotton buds.",
    "Category": "Personal Care",
    "new_price": 4.49,
    "old_price": 5.99,
    "image": p21_img 
  },
  {
    "id": 22,
    "name": "Compostable Trash Bags",
    "description": "Dispose of your waste responsibly with these compostable trash bags made from plant-based materials.",
    "Category": "Home & Garden",
    "new_price": 8.99,
    "old_price": 11.49,
    "image": p22_img
  },
  {
    "id": 23,
    "name": "Natural Soy Wax Candles",
    "description": "Create a cozy atmosphere with these natural soy wax candles, free from harmful chemicals and additives.",
    "Category": "Home & Garden",
    "new_price": 12.99,
    "old_price": 15.99,
    "image": p23_img 
  },
  {
    "id": 24,
    "name": "Reusable Produce Bags",
    "description": "Reduce plastic waste at the grocery store with these reusable produce bags made from organic cotton mesh.",
    "Category": "Home and Kitchen",
    "new_price": 9.49,
    "old_price": 11.99,
    "image": p24_img  
  },
  {
    "id": 25,
    "name": "Eco-Friendly Yoga Mat",
    "description": "Practice yoga with peace of mind on this eco-friendly yoga mat made from natural materials.",
    "Category": "Sports & Outdoors",
    "new_price": 24.99,
    "old_price": 29.99,
    "image": p25_img
  },
  {
    "id": 26,
    "name": "Organic Beeswax Lip Balm",
    "description": "Keep your lips hydrated and nourished with this organic beeswax lip balm.",
    "Category": "Personal Care",
    "new_price": 3.99,
    "old_price": 5.49,
    "image": p26_img
  },
  {
    "id": 27,
    "name": "Recycled Glass Water Tumbler",
    "description": "Sip your favorite beverages in style with this recycled glass water tumbler, perfect for home or office use.",
    "Category": "Home and Kitchen",
    "new_price": 8.99,
    "old_price": 10.99,
    "image": p27_img
  },
  {
    "id": 28,
    "name": "Organic Cotton Bed Sheets",
    "description": "Enjoy a comfortable and eco-friendly sleep with these organic cotton bed sheets.",
    "Category": "Home & Garden",
    "new_price": 39.99,
    "old_price": 49.99,
    "image": p28_img},
  {
  "id": 29,
    "name": "Reusable Beeswax Food Wraps",
    "description": "Keep your food fresh and reduce plastic waste with these reusable beeswax food wraps.",
    "Category": "Kitchen & Dining",
    "new_price": 11.49,
    "old_price": 14.99,
    "image": p29_img
  },
  {
    "id": 30,
    "name": "Biodegradable Bamboo Soap Dish",
    "description": "Organize your bathroom essentials with this eco-friendly bamboo soap dish, perfect for storing your favorite bar soap.",
    "Category": "Home & Garden",
    "new_price": 5.99,
    "old_price": 7.49,
    "image": p30_img
  },
  {
    "id": 31,
    "name": "Natural Loofah Shower Sponge",
    "description": "Exfoliate and cleanse your skin naturally with this biodegradable loofah shower sponge.",
    "Category": "Personal Care",
    "new_price": 4.49,
    "old_price": 5.99,
    "image": p31_img
  },
  {
    "id": 32,
    "name": "Recycled Paper Greeting Cards",
    "description": "Send heartfelt messages with these eco-friendly greeting cards made from recycled paper.",
    "Category": "Stationery & Office Supplies",
    "new_price": 3.49,
    "old_price": 4.99,
    "image": p32_img
  },
  {
    "id": 33,
    "name": "Reusable Bamboo Coffee Filters",
    "description": "Brew your favorite coffee sustainably with these reusable bamboo coffee filters.",
    "Category": "Home and Kitchen",
    "new_price": 7.99,
    "old_price": 9.49,
    "image": p33_img
  },
  {
    "id": 34,
    "name": "Biodegradable Plant Pots",
    "description": "Grow your own herbs and plants in these biodegradable plant pots made from plant-based materials.",
    "Category": "Home & Garden",
    "new_price": 6.99,
    "old_price": 8.99,
    "image": p34_img},
  {
    "id": 35,
    "name": "Eco-Friendly Bamboo Hand Towels",
    "description": "Dry your hands in style with these eco-friendly bamboo hand towels, perfect for your kitchen or bathroom.",
    "Category": "Home & Garden",
    "new_price": 5.99,
    "old_price": 7.49,
    "image": p35_img },
  {
    "id": 36,
    "name": "Recycled Glass Drinking Straws",
    "description": "Sip your favorite beverages sustainably with these recycled glass drinking straws.",
    "Category": "Home and Kitchen",
    "new_price": 9.49,
    "old_price": 11.99,
    "image": p36_img  },
  {
    "id": 37,
    "name": "Eco-Friendly Bamboo Laptop Stand",
    "description": "Elevate your laptop and improve ergonomics with this eco-friendly bamboo laptop stand.",
    "Category": "Electronics",
    "new_price": 14.99,
    "old_price": 18.49,
    "image": p37_img  },
  {
    "id": 38,
    "name": "Organic Cotton Baby Onesies",
    "description": "Keep your little one comfortable and stylish with these organic cotton baby onesies.",
    "Category": "Baby & Kids",
    "new_price": 9.99,
    "old_price": 12.99,
    "image": p38_img  },
  {
    "id": 39,
    "name": "Biodegradable Bamboo Dish Brush",
    "description": "Clean your dishes with ease using this biodegradable bamboo dish brush, perfect for eco-friendly kitchens.",
    "Category": "Home and Kitchen",
    "new_price": 6.49,
    "old_price": 8.49,
    "image": p39_img},
  {
    "id":40,
    "name": "Natural Cork Yoga Blocks",
    "description": "Support your yoga practice with these natural cork yoga blocks, eco-friendly and durable.",
    "Category": "Sports & Outdoors",
    "new_price": 10.99,
    "old_price": 13.49,
    "image": p40_img },
  {
    "id": 41,
    "name": "Reusable Bamboo Travel Utensils",
    "description": "Reduce plastic waste while traveling with these reusable bamboo travel utensils, perfect for meals on the go.",
    "Category": "Travel & Leisure",
    "new_price": 7.99,
    "old_price": 9.99,
    "image": p41_img
  },
  {
    "id": 42,
    "name": "Recycled Plastic Pet Toys",
    "description": "Keep your furry friends entertained with these eco-friendly pet toys made from recycled plastic materials.",
    "Category": "Pet Supplies",
    "new_price": 5.49,
    "old_price": 6.99,
    "image": p42_img
  },
  {
    "id": 43,
    "name": "Compostable Bamboo Disposable Plates",
    "description": "Host eco-friendly parties and events with these compostable bamboo disposable plates, sturdy and sustainable.",
    "Category": "Party Supplies",
    "new_price": 12.99,
    "old_price": 15.49,
    "image": p43_img
  },
  {
    "id": 44,
    "name": "Eco-Friendly Bamboo Laptop Case",
    "description": "Protect your laptop and the environment with this eco-friendly bamboo laptop case, stylish and sustainable.",
    "Category": "Electronics",
    "new_price": 19.99,
    "old_price": 24.49,
    "image": p44_img 
  },
  {
    "id": 45,
    "name": "Biodegradable Paper Drinking Cups",
    "description": "Serve beverages at your next gathering with these biodegradable paper drinking cups, eco-friendly and convenient.",
    "Category": "Party Supplies",
    "new_price": 8.49,
    "old_price": 10.99,
    "image": p45_img
  },
  {
    "id": 46,
    "name": "Natural Jute Plant Hangers",
    "description": "Display your plants in style with these natural jute plant hangers, perfect for indoor and outdoor use.",
    "Category": "Home & Garden",
    "new_price": 6.99,
    "old_price": 8.99,
    "image": p46_img
  }
];

export default all_product

