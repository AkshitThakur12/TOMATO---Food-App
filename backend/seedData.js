const mongoose = require('mongoose');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const bcrypt = require('bcryptjs');

// Restaurant data with dishes
const restaurants = [
    {
        name: "Spice Garden",
        email: "spicegarden@example.com",
        phone: "+91 98765 43210",
        restaurantName: "Spice Garden",
        dishes: [
            { name: "Butter Chicken", description: "Creamy tomato-based curry with tender chicken pieces", price: 350, category: "Main Course" },
            { name: "Dal Makhani", description: "Rich and creamy black lentils slow-cooked with butter", price: 280, category: "Main Course" },
            { name: "Garlic Naan", description: "Soft bread brushed with garlic and butter", price: 80, category: "Bread" },
            { name: "Chicken Biryani", description: "Fragrant basmati rice with spiced chicken", price: 450, category: "Main Course" },
            { name: "Paneer Tikka", description: "Grilled cottage cheese with aromatic spices", price: 320, category: "Appetizer" },
            { name: "Raita", description: "Cool yogurt with cucumber and mint", price: 60, category: "Side Dish" },
            { name: "Gulab Jamun", description: "Sweet milk dumplings in rose syrup", price: 120, category: "Dessert" },
            { name: "Mango Lassi", description: "Refreshing yogurt drink with mango", price: 90, category: "Beverage" },
            { name: "Chicken Curry", description: "Traditional Indian chicken curry", price: 380, category: "Main Course" },
            { name: "Jeera Rice", description: "Basmati rice tempered with cumin seeds", price: 100, category: "Rice" },
            { name: "Aloo Gobi", description: "Potato and cauliflower curry", price: 250, category: "Vegetarian" },
            { name: "Chicken Kebab", description: "Grilled chicken with spices", price: 420, category: "Appetizer" },
            { name: "Tandoori Roti", description: "Traditional Indian bread", price: 25, category: "Bread" },
            { name: "Chicken Tikka", description: "Marinated chicken grilled to perfection", price: 380, category: "Appetizer" },
            { name: "Mixed Veg Curry", description: "Assorted vegetables in rich gravy", price: 220, category: "Vegetarian" }
        ]
    },
    {
        name: "Royal Kitchen",
        email: "royalkitchen@example.com",
        phone: "+91 98765 43211",
        restaurantName: "Royal Kitchen",
        dishes: [
            { name: "Mutton Biryani", description: "Aromatic rice with tender mutton pieces", price: 550, category: "Main Course" },
            { name: "Kadai Chicken", description: "Chicken cooked in kadai with bell peppers", price: 420, category: "Main Course" },
            { name: "Rogan Josh", description: "Traditional Kashmiri lamb curry", price: 480, category: "Main Course" },
            { name: "Chicken 65", description: "Spicy deep-fried chicken appetizer", price: 350, category: "Appetizer" },
            { name: "Fish Curry", description: "Coastal style fish in coconut curry", price: 380, category: "Main Course" },
            { name: "Prawn Masala", description: "Spicy prawns in onion-tomato gravy", price: 450, category: "Main Course" },
            { name: "Chicken Shawarma", description: "Middle Eastern spiced chicken wrap", price: 320, category: "Main Course" },
            { name: "Falafel", description: "Crispy chickpea fritters", price: 180, category: "Appetizer" },
            { name: "Hummus", description: "Creamy chickpea dip with tahini", price: 150, category: "Appetizer" },
            { name: "Pita Bread", description: "Soft Middle Eastern bread", price: 60, category: "Bread" },
            { name: "Chicken Mandi", description: "Arabian spiced rice with chicken", price: 420, category: "Main Course" },
            { name: "Lamb Kofta", description: "Spiced lamb meatballs in gravy", price: 380, category: "Main Course" },
            { name: "Biryani Rice", description: "Fragrant basmati rice with saffron", price: 120, category: "Rice" },
            { name: "Chicken Tikka Masala", description: "Creamy tomato curry with grilled chicken", price: 400, category: "Main Course" },
            { name: "Naan Bread", description: "Leavened flatbread", price: 50, category: "Bread" }
        ]
    },
    {
        name: "Green Valley",
        email: "greenvalley@example.com",
        phone: "+91 98765 43212",
        restaurantName: "Green Valley",
        dishes: [
            { name: "Palak Paneer", description: "Cottage cheese in spinach gravy", price: 320, category: "Vegetarian" },
            { name: "Chana Masala", description: "Spiced chickpea curry", price: 180, category: "Vegetarian" },
            { name: "Rajma Curry", description: "Red kidney beans in tomato gravy", price: 200, category: "Vegetarian" },
            { name: "Aloo Paratha", description: "Stuffed bread with spiced potatoes", price: 80, category: "Main Course" },
            { name: "Gobi Manchurian", description: "Indo-Chinese cauliflower fritters", price: 250, category: "Appetizer" },
            { name: "Veg Biryani", description: "Fragrant rice with mixed vegetables", price: 280, category: "Main Course" },
            { name: "Paneer Butter Masala", description: "Cottage cheese in rich tomato gravy", price: 350, category: "Vegetarian" },
            { name: "Samosa", description: "Crispy pastry with spiced potatoes", price: 30, category: "Appetizer" },
            { name: "Chole Bhature", description: "Spiced chickpeas with fried bread", price: 120, category: "Main Course" },
            { name: "Veg Fried Rice", description: "Stir-fried rice with vegetables", price: 180, category: "Main Course" },
            { name: "Mushroom Curry", description: "Button mushrooms in creamy gravy", price: 280, category: "Vegetarian" },
            { name: "Veg Momos", description: "Steamed dumplings with vegetables", price: 120, category: "Appetizer" },
            { name: "Paneer Tikka", description: "Grilled cottage cheese with spices", price: 300, category: "Appetizer" },
            { name: "Mixed Veg Biryani", description: "Rice with assorted vegetables", price: 250, category: "Main Course" },
            { name: "Veg Manchurian", description: "Vegetable balls in tangy sauce", price: 200, category: "Appetizer" }
        ]
    },
    {
        name: "Coastal Delights",
        email: "coastaldelights@example.com",
        phone: "+91 98765 43213",
        restaurantName: "Coastal Delights",
        dishes: [
            { name: "Fish Fry", description: "Crispy fried fish with spices", price: 350, category: "Main Course" },
            { name: "Prawn Curry", description: "Coconut-based prawn curry", price: 420, category: "Main Course" },
            { name: "Crab Masala", description: "Spicy crab in onion-tomato gravy", price: 500, category: "Main Course" },
            { name: "Fish Biryani", description: "Aromatic rice with fish", price: 380, category: "Main Course" },
            { name: "Squid Fry", description: "Crispy fried squid rings", price: 320, category: "Appetizer" },
            { name: "Coconut Rice", description: "Fragrant rice with coconut", price: 150, category: "Rice" },
            { name: "Fish Curry", description: "Traditional coastal fish curry", price: 300, category: "Main Course" },
            { name: "Prawn Biryani", description: "Rice with spiced prawns", price: 450, category: "Main Course" },
            { name: "Crab Fried Rice", description: "Fried rice with crab meat", price: 380, category: "Main Course" },
            { name: "Fish Pakora", description: "Deep-fried fish fritters", price: 200, category: "Appetizer" },
            { name: "Prawn Masala", description: "Spicy prawns in rich gravy", price: 400, category: "Main Course" },
            { name: "Fish Cutlet", description: "Spiced fish patties", price: 180, category: "Appetizer" },
            { name: "Crab Curry", description: "Coconut crab curry", price: 480, category: "Main Course" },
            { name: "Squid Masala", description: "Spicy squid in tomato gravy", price: 350, category: "Main Course" },
            { name: "Fish Manchurian", description: "Indo-Chinese fish balls", price: 320, category: "Appetizer" }
        ]
    },
    {
        name: "Punjab Dhaba",
        email: "punjabdhaba@example.com",
        phone: "+91 98765 43214",
        restaurantName: "Punjab Dhaba",
        dishes: [
            { name: "Sarson da Saag", description: "Mustard greens with makki roti", price: 200, category: "Main Course" },
            { name: "Chole Bhature", description: "Spiced chickpeas with fried bread", price: 120, category: "Main Course" },
            { name: "Rajma Chawal", description: "Kidney beans with rice", price: 150, category: "Main Course" },
            { name: "Aloo Paratha", description: "Stuffed bread with potatoes", price: 80, category: "Main Course" },
            { name: "Lassi", description: "Sweet yogurt drink", price: 60, category: "Beverage" },
            { name: "Kadhi Chawal", description: "Yogurt curry with rice", price: 120, category: "Main Course" },
            { name: "Makki Roti", description: "Corn flour bread", price: 40, category: "Bread" },
            { name: "Punjabi Chole", description: "Spiced chickpeas", price: 100, category: "Main Course" },
            { name: "Butter Chicken", description: "Creamy tomato chicken curry", price: 380, category: "Main Course" },
            { name: "Tandoori Chicken", description: "Clay oven roasted chicken", price: 450, category: "Main Course" },
            { name: "Dal Tadka", description: "Tempered lentils", price: 120, category: "Main Course" },
            { name: "Punjabi Samosa", description: "Spiced potato samosas", price: 30, category: "Appetizer" },
            { name: "Chicken Tikka", description: "Grilled spiced chicken", price: 400, category: "Appetizer" },
            { name: "Paneer Tikka", description: "Grilled cottage cheese", price: 350, category: "Appetizer" },
            { name: "Punjabi Lassi", description: "Sweet yogurt with cream", price: 80, category: "Beverage" }
        ]
    },
    {
        name: "South Indian Corner",
        email: "southindian@example.com",
        phone: "+91 98765 43215",
        restaurantName: "South Indian Corner",
        dishes: [
            { name: "Dosa", description: "Crispy rice crepe with sambar", price: 80, category: "Main Course" },
            { name: "Idli", description: "Steamed rice cakes", price: 60, category: "Main Course" },
            { name: "Vada", description: "Crispy lentil fritters", price: 40, category: "Appetizer" },
            { name: "Sambar", description: "Spicy lentil soup", price: 30, category: "Side Dish" },
            { name: "Coconut Chutney", description: "Fresh coconut dip", price: 20, category: "Side Dish" },
            { name: "Masala Dosa", description: "Dosa with spiced potatoes", price: 120, category: "Main Course" },
            { name: "Rava Dosa", description: "Semolina crepe", price: 100, category: "Main Course" },
            { name: "Upma", description: "Semolina porridge", price: 60, category: "Main Course" },
            { name: "Pongal", description: "Rice and lentil porridge", price: 80, category: "Main Course" },
            { name: "Bisi Bele Bath", description: "Spicy rice and lentil dish", price: 100, category: "Main Course" },
            { name: "Rasam", description: "Spicy tamarind soup", price: 40, category: "Side Dish" },
            { name: "Curd Rice", description: "Rice with yogurt", price: 60, category: "Main Course" },
            { name: "Filter Coffee", description: "Traditional South Indian coffee", price: 50, category: "Beverage" },
            { name: "Payasam", description: "Sweet rice pudding", price: 80, category: "Dessert" },
            { name: "Bonda", description: "Spiced potato fritters", price: 50, category: "Appetizer" }
        ]
    },
    {
        name: "Chinese Express",
        email: "chineseexpress@example.com",
        phone: "+91 98765 43216",
        restaurantName: "Chinese Express",
        dishes: [
            { name: "Chicken Fried Rice", description: "Stir-fried rice with chicken", price: 200, category: "Main Course" },
            { name: "Veg Noodles", description: "Stir-fried noodles with vegetables", price: 150, category: "Main Course" },
            { name: "Chicken Manchurian", description: "Spicy chicken balls in sauce", price: 250, category: "Main Course" },
            { name: "Veg Spring Rolls", description: "Crispy vegetable rolls", price: 120, category: "Appetizer" },
            { name: "Chicken Momos", description: "Steamed chicken dumplings", price: 180, category: "Appetizer" },
            { name: "Sweet and Sour Chicken", description: "Tangy chicken with vegetables", price: 280, category: "Main Course" },
            { name: "Hakka Noodles", description: "Spicy stir-fried noodles", price: 180, category: "Main Course" },
            { name: "Chicken Lollipop", description: "Spicy chicken wings", price: 300, category: "Appetizer" },
            { name: "Veg Fried Rice", description: "Stir-fried rice with vegetables", price: 150, category: "Main Course" },
            { name: "Chicken 65", description: "Spicy deep-fried chicken", price: 250, category: "Appetizer" },
            { name: "Schezwan Rice", description: "Spicy rice with vegetables", price: 200, category: "Main Course" },
            { name: "Chicken Satay", description: "Grilled chicken skewers", price: 220, category: "Appetizer" },
            { name: "Veg Manchurian", description: "Vegetable balls in sauce", price: 180, category: "Main Course" },
            { name: "Chicken Curry", description: "Spicy chicken in coconut milk", price: 300, category: "Main Course" },
            { name: "Chicken Biryani", description: "Spiced rice with chicken", price: 250, category: "Main Course" }
        ]
    },
    {
        name: "Italian Bistro",
        email: "italianbistro@example.com",
        phone: "+91 98765 43217",
        restaurantName: "Italian Bistro",
        dishes: [
            { name: "Margherita Pizza", description: "Classic tomato and mozzarella pizza", price: 350, category: "Main Course" },
            { name: "Pepperoni Pizza", description: "Pizza with spicy pepperoni", price: 450, category: "Main Course" },
            { name: "Pasta Carbonara", description: "Creamy pasta with bacon", price: 380, category: "Main Course" },
            { name: "Chicken Alfredo", description: "Creamy pasta with chicken", price: 420, category: "Main Course" },
            { name: "Garlic Bread", description: "Toasted bread with garlic butter", price: 120, category: "Appetizer" },
            { name: "Caesar Salad", description: "Fresh lettuce with Caesar dressing", price: 200, category: "Salad" },
            { name: "Chicken Wings", description: "Spicy buffalo chicken wings", price: 300, category: "Appetizer" },
            { name: "Mushroom Risotto", description: "Creamy rice with mushrooms", price: 350, category: "Main Course" },
            { name: "Bruschetta", description: "Toasted bread with tomatoes", price: 150, category: "Appetizer" },
            { name: "Chicken Parmesan", description: "Breaded chicken with cheese", price: 450, category: "Main Course" },
            { name: "Veggie Pizza", description: "Pizza with assorted vegetables", price: 320, category: "Main Course" },
            { name: "Pasta Arrabiata", description: "Spicy tomato pasta", price: 300, category: "Main Course" },
            { name: "Chicken Lasagna", description: "Layered pasta with chicken", price: 400, category: "Main Course" },
            { name: "Tiramisu", description: "Classic Italian dessert", price: 250, category: "Dessert" },
            { name: "Gelato", description: "Italian ice cream", price: 120, category: "Dessert" }
        ]
    }
];

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tomatoDB');
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({ userType: 'chef' });
        await MenuItem.deleteMany({});
        console.log('Cleared existing data');

        // Create restaurants and their dishes
        for (const restaurant of restaurants) {
            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('password123', salt);

            // Create chef user
            const chef = new User({
                name: restaurant.name,
                email: restaurant.email,
                phone: restaurant.phone,
                password: hashedPassword,
                userType: 'chef',
                restaurantName: restaurant.restaurantName,
                isActive: true
            });

            const savedChef = await chef.save();
            console.log(`Created chef: ${restaurant.name}`);

            // Create menu items for this chef
            for (const dish of restaurant.dishes) {
                const menuItem = new MenuItem({
                    user: savedChef._id,
                    name: dish.name,
                    description: dish.description,
                    price: dish.price,
                    category: dish.category
                });

                await menuItem.save();
            }

            console.log(`Added ${restaurant.dishes.length} dishes for ${restaurant.name}`);
        }

        console.log('Database seeded successfully!');
        console.log(`Created ${restaurants.length} restaurants with dishes`);
        
        // Create a sample customer for testing
        const customerSalt = await bcrypt.genSalt(10);
        const customerPassword = await bcrypt.hash('password123', customerSalt);
        const customer = new User({
            name: 'John Customer',
            email: 'customer@example.com',
            phone: '+91 98765 43218',
            password: customerPassword,
            userType: 'customer',
            isActive: true
        });
        await customer.save();
        console.log('Created sample customer: John Customer');

        // Create a sample delivery partner
        const deliverySalt = await bcrypt.genSalt(10);
        const deliveryPassword = await bcrypt.hash('password123', deliverySalt);
        const deliveryPartner = new User({
            name: 'Mike Delivery',
            email: 'delivery@example.com',
            phone: '+91 98765 43219',
            password: deliveryPassword,
            userType: 'delivery',
            isActive: true
        });
        await deliveryPartner.save();
        console.log('Created sample delivery partner: Mike Delivery');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

// Run the seed function
seedDatabase();
