import React, { useState, useEffect, useRef } from 'react';
import { Home, UtensilsCrossed, Bot, ClipboardList, BarChart2, MessageSquare, Map, DollarSign, CheckCircle, XCircle, LogOut, Bell, User, Mail, Key, Phone, Building, PlusCircle, Trash2, Loader2, Sparkles, ShoppingCart, ShoppingBag, Star } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import ChefLocationMap from './components/ChefLocationMap';
import LiveTrackingMap from './components/LiveTrackingMap';
import './components/MapStyles.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Mock Data
const mockSalesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
        label: 'Sales (₹)',
        data: [1200, 1900, 3000, 5000, 2300, 4200, 3500],
    }],
};

const mockReviews = [
    { customer: 'Anisha P.', rating: 5, comment: 'Absolutely delicious! The best paneer I have ever had. Will order again!' },
    { customer: 'Vikram R.', rating: 4, comment: 'Good food, but the delivery was a bit late. Overall a positive experience.' },
];

const mockDeliveries = [
    { id: '#2812-03', pickup: 'Chef Priya\'s Kitchen, Sec 70', dropoff: 'House 123, Phase 5, Mohali', status: 'Pending' },
    { id: '#2811-05', pickup: 'Chef Arjun\'s Cloud, Ind. Area', dropoff: 'Global Business Park, Zirakpur', status: 'Picked Up' },
];

// NEW: Mock order requests for the chef
const mockChefOrders = [
    {
        id: '#ORD-12A3',
        customerName: 'Rohan Sharma',
        items: [
            { name: 'Shahi Paneer', quantity: 2 },
            { name: 'Garlic Naan', quantity: 4 },
        ],
        total: 750,
        status: 'Pending',
    },
    {
        id: '#ORD-12B1',
        customerName: 'Priya Verma',
        items: [
            { name: 'Chicken Biryani', quantity: 1 },
            { name: 'Raita', quantity: 1 },
        ],
        total: 450,
        status: 'Pending',
    },
    {
        id: '#ORD-12C9',
        customerName: 'Amit Singh',
        items: [
            { name: 'Dal Makhani', quantity: 1 },
            { name: 'Jeera Rice', quantity: 1 },
            { name: 'Lassi', quantity: 2 },
        ],
        total: 520,
        status: 'Pending',
    }
];


// Main App Component
const App = () => {
    const [authState, setAuthState] = useState('login'); // 'login', 'register', 'dashboard'
    const [currentUser, setCurrentUser] = useState(null);
    const [currentRoute, setCurrentRoute] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        if (token && user) {
            setCurrentUser(JSON.parse(user));
            setAuthState('dashboard');
            // Set initial route based on user type
            const userType = JSON.parse(user).userType;
            switch (userType) {
                case 'chef':
                    setCurrentRoute('chef-dashboard');
                    break;
                case 'delivery':
                    setCurrentRoute('delivery-dashboard');
                    break;
                case 'customer':
                    setCurrentRoute('customer-dashboard');
                    break;
                default:
                    setCurrentRoute('login');
            }
        }
    }, []);

    const handleRegister = async (newUser) => {
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', },
                body: JSON.stringify(newUser),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Something went wrong');
            alert('Registration successful! Please log in.');
            setAuthState('login');
        } catch (error) {
            alert(`Registration failed: ${error.message}`);
        }
    };

    const handleLogin = async (credentials) => {
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', },
                body: JSON.stringify(credentials),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Something went wrong');
            
            console.log('Login successful for user type:', data.user.userType);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            setCurrentUser(data.user);
            setAuthState('dashboard');
            
            // Set route based on user type
            switch (data.user.userType) {
                case 'chef':
                    setCurrentRoute('chef-dashboard');
                    console.log('Setting route to chef-dashboard');
                    break;
                case 'delivery':
                    setCurrentRoute('delivery-dashboard');
                    console.log('Setting route to delivery-dashboard');
                    break;
                case 'customer':
                    setCurrentRoute('customer-dashboard');
                    console.log('Setting route to customer-dashboard');
                    break;
                default:
                    setCurrentRoute('login');
                    console.log('Unknown user type, setting route to login');
            }
        } catch (error) {
            alert(`Login failed: ${error.message}`);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setCurrentUser(null);
        setAuthState('login');
        setCurrentRoute('');
    };

    // Handle route changes
    const handleRouteChange = (route) => {
        setCurrentRoute(route);
    };

    switch (authState) {
        case 'login':
            return <LoginPage setAuthState={setAuthState} onLogin={handleLogin} />;
        case 'register':
            return <RegisterPage setAuthState={setAuthState} onRegister={handleRegister} />;
        case 'dashboard':
            return <Dashboard currentUser={currentUser} onLogout={handleLogout} currentRoute={currentRoute} onRouteChange={handleRouteChange} />;
        default:
            return <LoginPage setAuthState={setAuthState} onLogin={handleLogin} />;
    }
};

// ... (AuthLayout, LoginPage, RegisterPage, InputField components remain the same)
const AuthLayout = ({ children, title, subtitle }) => (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
        <div className="max-w-md w-full mx-auto">
            <img src="/logo.jpg" alt="Tomato Logo" className="w-40 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-center text-gray-900">{title}</h2>
            <p className="mt-2 text-center text-sm text-gray-600">{subtitle}</p>
        </div>
        <div className="max-w-md w-full mx-auto mt-8 bg-white p-8 border border-gray-200 rounded-lg shadow-sm">
            {children}
        </div>
    </div>
);

const LoginPage = ({ setAuthState, onLogin }) => {
    const [loginType, setLoginType] = useState('chef');
    const [emailOrPhone, setEmailOrPhone] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin({ emailOrPhone, password, userType: loginType });
    };

    return (
        <AuthLayout title="Welcome Back!" subtitle="Log in to continue to your dashboard.">
            <div className="mb-6">
                 <UserTypeSwitcher userType={loginType} setUserType={setLoginType} />
            </div>
            <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                    <label className="text-sm font-medium text-gray-700">Email or Phone Number</label>
                    <input type="text" value={emailOrPhone} onChange={(e) => setEmailOrPhone(e.target.value)} required className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                    <label className="text-sm font-medium text-gray-700">Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    Log In
                </button>
                <p className="text-center text-sm">
                    Don't have an account?{' '}
                    <button type="button" onClick={() => setAuthState('register')} className="font-medium text-indigo-600 hover:text-indigo-500">
                        Register Now
                    </button>
                </p>
            </form>
        </AuthLayout>
    );
};

const RegisterPage = ({ setAuthState, onRegister }) => {
    const [registerType, setRegisterType] = useState('chef');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        restaurantName: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        onRegister({ ...formData, userType: registerType });
    };

    return (
        <AuthLayout title="Create Your Account" subtitle={`Register as a ${registerType} to get started.`}>
            <div className="mb-6">
                <UserTypeSwitcher userType={registerType} setUserType={setRegisterType} />
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
                <InputField icon={<User />} type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                <InputField icon={<Mail />} type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                <InputField icon={<Phone />} type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
                {registerType === 'chef' && <InputField icon={<Building />} type="text" name="restaurantName" placeholder="Restaurant Name" value={formData.restaurantName} onChange={handleChange} required />}
                <InputField icon={<Key />} type="password" name="password" placeholder="Set Password" value={formData.password} onChange={handleChange} required />
                
                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    Create Account
                </button>
                <p className="text-center text-sm">
                    Already have an account?{' '}
                    <button type="button" onClick={() => setAuthState('login')} className="font-medium text-indigo-600 hover:text-indigo-500">
                        Log In
                    </button>
                </p>
            </form>
        </AuthLayout>
    );
};

const InputField = ({ icon, ...props }) => (
    <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            {React.cloneElement(icon, { size: 20 })}
        </div>
        <input {...props} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
    </div>
);


// Dashboard Component
const Dashboard = ({ currentUser, onLogout, currentRoute, onRouteChange }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [userType, setUserType] = useState(currentUser?.userType || 'chef');
    const [activeView, setActiveView] = useState('dashboard');

    // Update userType when currentUser changes
    useEffect(() => {
        if (currentUser?.userType) {
            setUserType(currentUser.userType);
        }
    }, [currentUser]);

    // Update activeView when currentRoute changes
    useEffect(() => {
        if (currentRoute) {
            const routeParts = currentRoute.split('-');
            if (routeParts.length > 1) {
                setActiveView(routeParts[1]);
            }
        }
    }, [currentRoute]);

    const renderContent = () => {
        console.log('Current user type:', userType);
        console.log('Current user:', currentUser);
        console.log('Active view:', activeView);
        
        if (userType === 'chef') {
            switch (activeView) {
                case 'dashboard': return <ChefDashboard />;
                case 'menu': return <SetMenuPage />;
                case 'chat': return <AIChatPage userType='chef' />;
                default: return <ChefDashboard />;
            }
        }
        if (userType === 'delivery') {
             switch (activeView) {
                case 'dashboard': return <DeliveryDashboard />;
                case 'chat': return <AIChatPage userType='delivery' />;
                default: return <DeliveryDashboard />;
            }
        }
        if (userType === 'customer') {
            switch (activeView) {
                case 'dashboard': return <CustomerDashboard />;
                case 'order': return <CustomerOrderPage />;
                case 'orders': return <CustomerOrdersPage />;
                default: return <CustomerDashboard />;
            }
        }
        return <div>Unknown user type: {userType}</div>;
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <aside className={`bg-white text-gray-800 w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition duration-200 ease-in-out z-20 shadow-lg`}>
                <div className="text-center px-4">
                    <img src="/logo.jpg" alt="Tomato Logo" className="w-32 mx-auto" />
                    <p className="text-sm text-gray-500 mt-2">Home Cook Dashboard</p>
                </div>
                <nav>
                    {userType === 'chef' ? <ChefNav activeView={activeView} setActiveView={setActiveView} onRouteChange={onRouteChange} /> : 
                     userType === 'delivery' ? <DeliveryNav activeView={activeView} setActiveView={setActiveView} onRouteChange={onRouteChange} /> :
                     userType === 'customer' ? <CustomerNav activeView={activeView} setActiveView={setActiveView} onRouteChange={onRouteChange} /> : null}
                </nav>
            </aside>

            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex justify-between md:justify-end items-center p-4 bg-white border-b">
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-600">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </button>
                    <div className="flex items-center space-x-4">
                        <Bell className="text-gray-500 cursor-pointer" />
                        <UserProfile user={currentUser} onLogout={onLogout} />
                    </div>
                </header>
                
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-8">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

// ... UserProfile component remains the same
const UserProfile = ({ user, onLogout }) => {
    const [isOpen, setIsOpen] = useState(false);
    const profileRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [profileRef]);

    if (!user) return null;

    return (
        <div className="relative" ref={profileRef}>
            <img 
                src={`https://i.pravatar.cc/150?u=${user.email}`} 
                alt="User" 
                className="w-10 h-10 rounded-full cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            />
             <span className="absolute right-0 bottom-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-white"></span>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
                    <div className="px-4 py-2 text-sm text-gray-700">
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <div className="border-t border-gray-100"></div>
                    <button onClick={onLogout} className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <LogOut size={16} className="mr-2" />
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}

const NavLink = ({ active, onClick, icon, children }) => (
    <button onClick={onClick} className={`flex items-center space-x-2 w-full text-left py-2.5 px-4 rounded transition duration-200 ${active ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'hover:bg-indigo-50'}`}>
        {icon}<span>{children}</span>
    </button>
);

const ChefNav = ({ activeView, setActiveView, onRouteChange }) => (
    <>
        <NavLink active={activeView === 'dashboard'} onClick={() => { setActiveView('dashboard'); onRouteChange('chef-dashboard'); }} icon={<Home />}>Dashboard</NavLink>
        <NavLink active={activeView === 'menu'} onClick={() => { setActiveView('menu'); onRouteChange('chef-menu'); }} icon={<UtensilsCrossed />}>Set Menu</NavLink>
        <NavLink active={activeView === 'chat'} onClick={() => { setActiveView('chat'); onRouteChange('chef-chat'); }} icon={<MessageSquare />}>AI Recipe Assistant</NavLink>
    </>
);

const DeliveryNav = ({ activeView, setActiveView, onRouteChange }) => (
    <>
        <NavLink active={activeView === 'dashboard'} onClick={() => { setActiveView('dashboard'); onRouteChange('delivery-dashboard'); }} icon={<Home />}>Dashboard</NavLink>
        <NavLink active={activeView === 'chat'} onClick={() => { setActiveView('chat'); onRouteChange('delivery-chat'); }} icon={<MessageSquare />}>Chat Support</NavLink>
        <a href="#tracking" className="flex items-center space-x-2 py-2.5 px-4 rounded transition duration-200 hover:bg-indigo-50"><Map /><span>Live Tracking</span></a>
    </>
);

const CustomerNav = ({ activeView, setActiveView, onRouteChange }) => (
    <>
        <NavLink active={activeView === 'dashboard'} onClick={() => { setActiveView('dashboard'); onRouteChange('customer-dashboard'); }} icon={<Home />}>Dashboard</NavLink>
        <NavLink active={activeView === 'order'} onClick={() => { setActiveView('order'); onRouteChange('customer-order'); }} icon={<ShoppingBag />}>Order Food</NavLink>
        <NavLink active={activeView === 'orders'} onClick={() => { setActiveView('orders'); onRouteChange('customer-orders'); }} icon={<ClipboardList />}>My Orders</NavLink>
    </>
);

const UserTypeSwitcher = ({ userType, setUserType }) => (
    <div className="flex w-full items-center bg-gray-200 rounded-full p-1">
        <button onClick={() => setUserType('chef')} className={`w-1/3 px-4 py-1 text-sm font-medium rounded-full transition-colors ${userType === 'chef' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600'}`}>Chef</button>
        <button onClick={() => setUserType('delivery')} className={`w-1/3 px-4 py-1 text-sm font-medium rounded-full transition-colors ${userType === 'delivery' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600'}`}>Delivery</button>
        <button onClick={() => setUserType('customer')} className={`w-1/3 px-4 py-1 text-sm font-medium rounded-full transition-colors ${userType === 'customer' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600'}`}>Customer</button>
    </div>
);

// --- SET MENU PAGE ---
const SetMenuPage = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [newItem, setNewItem] = useState({ name: '', description: '', price: '', category: 'Main Course' });
    const [isLoading, setIsLoading] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);

    const fetchMenuItems = async () => {
        setIsLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/menu', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) {
                let errorMessage = `Request failed with status ${response.status}`;
                const responseText = await response.text();
                try {
                    const errorData = JSON.parse(responseText);
                    errorMessage = errorData.message || errorMessage;
                } catch (e) {
                    errorMessage = "Server returned a non-JSON response. Check the backend server logs for errors.";
                    console.error("The server's response was not valid JSON:", responseText);
                }
                throw new Error(errorMessage);
            }
            const data = await response.json();
            setMenuItems(data);
        } catch (error) {
            console.error(error);
            alert(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMenuItems();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewItem(prev => ({ ...prev, [name]: value }));
    };
    
    const handleGenerateDescription = async () => {
        if (!newItem.name || !newItem.category) {
            alert("Please enter an item name and category first.");
            return;
        }
        setIsGenerating(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/ai/description', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}`},
                body: JSON.stringify({ itemName: newItem.name, category: newItem.category })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to generate description');
            setNewItem(prev => ({ ...prev, description: data.description }));
        } catch (error) {
            alert(error.message);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleAddItem = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/menu', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(newItem)
            });
            if (!response.ok) {
                let errorMessage = `Request failed with status ${response.status}`;
                const responseText = await response.text();
                try {
                    const errorData = JSON.parse(responseText);
                    errorMessage = errorData.message || errorMessage;
                } catch (e) {
                    errorMessage = "Server returned a non-JSON response. Check the backend server logs for errors.";
                    console.error("The server's response was not valid JSON:", responseText);
                }
                throw new Error(errorMessage);
            }
            
            const addedItem = await response.json();
            
            // Update local state immediately for better UX
            setMenuItems(prev => [...prev, addedItem]);
            
            // Also refresh from server to ensure consistency
            await fetchMenuItems(); 
            
            setNewItem({ name: '', description: '', price: '', category: 'Main Course' });
            
            // Show success message
            alert('Menu item added successfully!');
        } catch (error) {
            alert(error.message);
        }
    };

    const handleDeleteItem = async (itemId) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/menu/${itemId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) {
                 let errorMessage = `Request failed with status ${response.status}`;
                const responseText = await response.text();
                try {
                    const errorData = JSON.parse(responseText);
                    errorMessage = errorData.message || errorMessage;
                } catch (e) {
                    errorMessage = "Server returned a non-JSON response. Check the backend server logs for errors.";
                    console.error("The server's response was not valid JSON:", responseText);
                }
                throw new Error(errorMessage);
            }
            
            // Update local state immediately for better UX
            setMenuItems(prev => prev.filter(item => item._id !== itemId));
            
            // Also refresh from server to ensure consistency
            await fetchMenuItems();
            
            alert('Menu item deleted successfully!');
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><PlusCircle className="mr-2 text-indigo-500"/> Add New Menu Item</h3>
                <form onSubmit={handleAddItem} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" name="name" value={newItem.name} onChange={handleInputChange} placeholder="Item Name" required className="p-2 border rounded" />
                    <input type="number" name="price" value={newItem.price} onChange={handleInputChange} placeholder="Price (₹)" required className="p-2 border rounded" />
                    <div className="md:col-span-2 relative">
                        <textarea name="description" value={newItem.description} onChange={handleInputChange} placeholder="Description" required className="p-2 border rounded w-full h-24"></textarea>
                        <button type="button" onClick={handleGenerateDescription} disabled={isGenerating} className="absolute bottom-2 right-2 bg-indigo-100 text-indigo-600 text-xs font-semibold px-2 py-1 rounded-full flex items-center disabled:opacity-50">
                            {isGenerating ? <Loader2 className="animate-spin mr-1" size={14}/> : <Sparkles size={14} className="mr-1"/>}
                            Generate with AI
                        </button>
                    </div>
                    <select name="category" value={newItem.category} onChange={handleInputChange} className="p-2 border rounded">
                        <option>Main Course</option><option>Appetizer</option><option>Dessert</option><option>Beverage</option>
                    </select>
                    <button type="submit" className="md:col-start-2 bg-indigo-600 text-white font-bold py-2 px-4 rounded hover:bg-indigo-700">Add Item</button>
                </form>
            </div>
            {/* ... (Menu display logic remains the same) */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Your Menu</h3>
                {isLoading ? <p>Loading menu...</p> : (
                    <div className="space-y-4">
                        {menuItems.length > 0 ? menuItems.map(item => (
                            <div key={item._id} className="border p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold">{item.name} <span className="text-sm font-normal text-gray-500">({item.category})</span></h4>
                                    <p className="text-sm text-gray-600">{item.description}</p>
                                    <p className="font-semibold text-indigo-600 mt-1">₹{item.price}</p>
                                </div>
                                <button onClick={() => handleDeleteItem(item._id)} className="text-red-500 hover:text-red-700"><Trash2 /></button>
                            </div>
                        )) : <p>You haven't added any menu items yet.</p>}
                    </div>
                )}
            </div>
        </div>
    );
};

// --- UPDATED COMPONENT FOR AI CHAT & LOCAL RECIPE ASSISTANT ---
const AIChatPage = ({ userType }) => {
    const [mode, setMode] = useState('ingredients'); // 'ingredients' | 'dish'
    const [ingredients, setIngredients] = useState('');
    const [dishName, setDishName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [recipe, setRecipe] = useState('');

    const generateRecipe = async () => {
        setLoading(true);
        setError('');
        setRecipe('');
        try {
            const token = localStorage.getItem('token');
            const body = mode === 'ingredients' ? { ingredients } : { dishName };
            const response = await fetch('/api/ai/recipe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(body)
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'Failed to generate recipe');
            }
            setRecipe(data.recipe || 'No recipe generated.');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white h-full flex flex-col rounded-lg shadow-md">
            <div className="p-4 border-b flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-800 flex items-center"><MessageSquare className="mr-2 text-indigo-500"/> AI Chat & Recipe Assistant</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 flex-1">
                {/* Local Recipe Assistant */}
                <div className="p-4 border-r">
                    <div className="mb-4">
                        <div className="flex items-center space-x-2 bg-gray-100 rounded-full p-1 w-max">
                            <button onClick={() => setMode('ingredients')} className={`px-3 py-1 text-sm rounded-full ${mode === 'ingredients' ? 'bg-indigo-600 text-white' : 'text-gray-700'}`}>By Ingredients</button>
                            <button onClick={() => setMode('dish')} className={`px-3 py-1 text-sm rounded-full ${mode === 'dish' ? 'bg-indigo-600 text-white' : 'text-gray-700'}`}>By Dish Name</button>
                        </div>
                    </div>

                    {mode === 'ingredients' ? (
                        <div className="space-y-3">
                            <label className="text-sm text-gray-600">List ingredients (comma-separated)</label>
                            <textarea
                                className="w-full p-2 border rounded h-24"
                                placeholder="e.g., chicken, tomatoes, garlic, onion, rice"
                                value={ingredients}
                                onChange={e => setIngredients(e.target.value)}
                            />
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <label className="text-sm text-gray-600">Dish name</label>
                            <input
                                className="w-full p-2 border rounded"
                                placeholder="e.g., Chicken Biryani, Dal Makhani"
                                value={dishName}
                                onChange={e => setDishName(e.target.value)}
                            />
                        </div>
                    )}

                    <div className="mt-4">
                        <button
                            onClick={generateRecipe}
                            disabled={loading || (mode === 'ingredients' ? !ingredients.trim() : !dishName.trim())}
                            className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : <Sparkles className="mr-2" size={18} />}
                            Generate Recipe
                        </button>
                    </div>

                    {error && (
                        <div className="mt-4 p-3 bg-red-50 text-red-700 rounded">
                            {error}
                        </div>
                    )}

                    {recipe && (
                        <div className="mt-4 p-3 bg-gray-50 text-gray-800 rounded whitespace-pre-wrap">
                            {recipe}
                        </div>
                    )}
                </div>

                {/* Chatbase iframe (kept for general chat support) */}
                <div className="flex-1">
                    <iframe
                        src="https://www.chatbase.co/chatbot-iframe/Tgu6LV9Y3oDoqp8Vv-cr0"
                        width="100%"
                        style={{ height: '100%', minHeight: '700px', border: '0' }}
                        frameBorder="0"
                        title="Chatbase Assistant"
                    />
                </div>
            </div>
        </div>
    );
};

// Chef Dashboard Components
const ChefDashboard = () => {
    // Mock restaurant location data
    const restaurantLocation = {
        name: "Chef's Kitchen",
        address: "Sector 70, Chandigarh, Punjab",
        phone: "+91 98765 43210",
        lat: 30.7333,
        lng: 76.7794
    };

    useEffect(() => {
        const handler = (e) => {
            if (!e?.detail) return;
            const el = document.getElementById(e.detail);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
        window.addEventListener('tomato-scroll-to', handler);
        // Also support hash-based deep link
        if (window.location.hash === '#ai-recipe-widget') {
            const el = document.getElementById('ai-recipe-widget');
            if (el) {
                setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
            }
        }
        return () => window.removeEventListener('tomato-scroll-to', handler);
    }, []);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <OrderReview />
                <SalesData />
            </div>
            <div className="space-y-8">
                <Reviews />
                {/* Removed AI Assistant iframe card as requested */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                        <Map className="mr-2 text-indigo-500"/> Restaurant Location
                    </h3>
                    <ChefLocationMap 
                        restaurantLocation={restaurantLocation}
                        height="300px"
                    />
                </div>
            </div>
        </div>
    );
};

// --- UPDATED OrderReview component ---
const OrderReview = () => {
    const [orders, setOrders] = useState(mockChefOrders);

    const handleOrderStatusChange = (orderId, newStatus) => {
        setOrders(orders.map(order => 
            order.id === orderId ? { ...order, status: newStatus } : order
        ));
    };

    const pendingOrders = orders.filter(o => o.status === 'Pending');

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <ClipboardList className="mr-2 text-indigo-500"/> 
                Order Review
                {pendingOrders.length > 0 && 
                    <span className="ml-2 bg-indigo-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                        {pendingOrders.length}
                    </span>
                }
            </h3>
            <div className="space-y-4">
                {pendingOrders.length > 0 ? (
                    pendingOrders.map(order => (
                        <div key={order.id} className="border rounded-lg p-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-bold text-gray-900">Order {order.id}</p>
                                    <p className="text-sm font-semibold text-gray-700 mt-2">Customer: {order.customerName}</p>
                                    <ul className="text-sm text-gray-600 mt-1 list-disc pl-5">
                                        {order.items.map((item, index) => (
                                            <li key={index}>{item.quantity} x {item.name}</li>
                                        ))}
                                    </ul>
                                    <p className="font-bold text-indigo-600 mt-2">Total: ₹{order.total.toFixed(2)}</p>
                                </div>
                                <div className="flex flex-col items-end space-y-2">
                                    <button onClick={() => handleOrderStatusChange(order.id, 'Accepted')} className="flex items-center justify-center w-28 bg-green-500 text-white text-sm font-semibold py-2 rounded-lg hover:bg-green-600 transition"><CheckCircle size={16} className="mr-1"/> Accept</button>
                                    <button onClick={() => handleOrderStatusChange(order.id, 'Declined')} className="flex items-center justify-center w-28 bg-red-500 text-white text-sm font-semibold py-2 rounded-lg hover:bg-red-600 transition"><XCircle size={16} className="mr-1"/> Decline</button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center py-4 text-gray-500">No pending orders.</p>
                )}
            </div>
        </div>
    );
};

const SalesData = () => {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Weekly Sales Overview',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: function(value) {
                        return `₹${value}`;
                    }
                }
            }
        }
    };

    const data = {
        labels: mockSalesData.labels,
        datasets: [
            {
                label: 'Sales (₹)',
                data: mockSalesData.datasets[0].data,
                backgroundColor: 'rgba(79, 70, 229, 0.8)',
                borderColor: 'rgba(79, 70, 229, 1)',
                borderWidth: 1,
                borderRadius: 5,
            },
        ],
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><BarChart2 className="mr-2 text-indigo-500"/> Sales Data</h3>
            <div className="relative h-80">
                 <Bar options={options} data={data} />
            </div>
        </div>
    );
};

const Reviews = () => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Customer Reviews</h3>
        <div className="space-y-4">
            {mockReviews.map((review, i) => (
                <div key={i} className="border-b pb-2">
                    <div className="flex justify-between items-center">
                        <p className="font-semibold">{review.customer}</p>
                        <div className="flex items-center text-yellow-500">
                            {'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}
                        </div>
                    </div>
                    <p className="text-gray-600 text-sm mt-1">{review.comment}</p>
                </div>
            ))}
        </div>
    </div>
);


// ... (DeliveryDashboard and its child components remain the same)
const DeliveryDashboard = () => (
     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <OrderPickup />
            <LiveTracking />
        </div>
        <div className="space-y-8">
            <Earnings />
            <DeliveryChatSupport />
        </div>
    </div>
);

const OrderPickup = () => {
    const [deliveries, setDeliveries] = useState(mockDeliveries);

    const handleStatusChange = (id, newStatus) => {
        setDeliveries(deliveries.map(d => d.id === id ? { ...d, status: newStatus } : d));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><ClipboardList className="mr-2 text-indigo-500"/> Available Deliveries</h3>
            <div className="space-y-4">
                 {deliveries.filter(d => d.status === 'Pending').map(delivery => (
                    <div key={delivery.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start">
                             <div>
                                <p className="font-bold text-gray-900">Order {delivery.id}</p>
                                <p className="text-sm text-gray-600 mt-1"><span className="font-semibold">From:</span> {delivery.pickup}</p>
                                <p className="text-sm text-gray-600"><span className="font-semibold">To:</span> {delivery.dropoff}</p>
                            </div>
                            <div className="flex flex-col items-end space-y-2">
                                <button onClick={() => handleStatusChange(delivery.id, 'Accepted')} className="flex items-center justify-center w-24 bg-green-500 text-white text-sm font-semibold py-2 rounded-lg hover:bg-green-600 transition"><CheckCircle size={16} className="mr-1"/> Accept</button>
                                <button onClick={() => handleStatusChange(delivery.id, 'Declined')} className="flex items-center justify-center w-24 bg-red-500 text-white text-sm font-semibold py-2 rounded-lg hover:bg-red-600 transition"><XCircle size={16} className="mr-1"/> Decline</button>
                            </div>
                        </div>
                    </div>
                 ))}
                 {deliveries.filter(d => d.status === 'Pending').length === 0 && <p className="text-center py-4 text-gray-500">No available deliveries right now.</p>}
            </div>
        </div>
    );
};

const LiveTracking = () => {
    const [activeDelivery] = useState(mockDeliveries[0]); // Set first delivery as active
    
    const handleLocationUpdate = (loc) => {
        // Optional: hook for future use
        // console.log('Location update:', loc);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Map className="mr-2 text-indigo-500"/> Live Tracking & Navigation
            </h3>
            <LiveTrackingMap 
                activeDelivery={activeDelivery}
                onLocationUpdate={handleLocationUpdate}
            />
        </div>
    );
};

const Earnings = () => (
     <div className="bg-green-500 text-white p-6 rounded-lg shadow-md text-center">
         <h3 className="text-xl font-bold mb-2 flex items-center justify-center"><DollarSign className="mr-2"/> Today's Earnings</h3>
         <p className="text-4xl font-extrabold">₹964.00</p>
         <p className="text-green-100 text-sm mt-1">from 6 completed deliveries</p>
     </div>
);

const DeliveryChatSupport = () => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><MessageSquare className="mr-2 text-indigo-500"/> Chat Support</h3>
        <div className="w-full" style={{ height: '500px' }}>
            <iframe
                src="https://www.chatbase.co/chatbot-iframe/Tgu6LV9Y3oDoqp8Vv-cr0"
                width="100%"
                style={{ height: '100%', border: '0' }}
                frameBorder="0"
                title="Chatbase Assistant (Delivery)"
            />
        </div>
    </div>
);

// Customer Components
const CustomerDashboard = () => {
    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome to Tomato!</h2>
                <p className="text-gray-600 mb-6">Discover delicious home-cooked meals from local chefs in your area.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-indigo-50 p-4 rounded-lg">
                        <ShoppingBag className="w-8 h-8 text-indigo-600 mb-2" />
                        <h3 className="font-semibold text-gray-800">Order Food</h3>
                        <p className="text-sm text-gray-600">Browse and order from local chefs</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                        <ClipboardList className="w-8 h-8 text-green-600 mb-2" />
                        <h3 className="font-semibold text-gray-800">Track Orders</h3>
                        <p className="text-sm text-gray-600">Monitor your order status</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                        <Star className="w-8 h-8 text-purple-600 mb-2" />
                        <h3 className="font-semibold text-gray-800">Rate & Review</h3>
                        <p className="text-sm text-gray-600">Share your experience</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CustomerOrderPage = () => {
    const [dishes, setDishes] = useState([]);
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDishes();
    }, []);

    const fetchDishes = async () => {
        try {
            const token = localStorage.getItem('token');
            console.log('Fetching dishes with token:', token ? 'Present' : 'Missing');
            const response = await fetch('/api/menu', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            console.log('Response status:', response.status);
            const data = await response.json();
            console.log('Fetched dishes:', data);
            if (response.ok) {
                setDishes(data);
            } else {
                console.error('API Error:', data.message);
            }
        } catch (error) {
            console.error('Error fetching dishes:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = (dish) => {
        const existingItem = cart.find(item => item._id === dish._id);
        if (existingItem) {
            setCart(cart.map(item => 
                item._id === dish._id 
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { ...dish, quantity: 1 }]);
        }
    };

    const removeFromCart = (dishId) => {
        setCart(cart.filter(item => item._id !== dishId));
    };

    const updateQuantity = (dishId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(dishId);
        } else {
            setCart(cart.map(item => 
                item._id === dishId ? { ...item, quantity } : item
            ));
        }
    };

    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const placeOrder = async () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/orders/create', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    items: cart.map(item => ({
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price
                    })),
                    total: getTotalPrice()
                })
            });

            const data = await response.json();
            if (response.ok) {
                alert('Order placed successfully!');
                setCart([]);
            } else {
                alert(`Order failed: ${data.message}`);
            }
        } catch (error) {
            alert(`Order failed: ${error.message}`);
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin w-8 h-8" /></div>;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Dishes</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {dishes.length === 0 ? (
                            <div className="col-span-2 text-center py-8">
                                <p className="text-gray-500">No dishes available. Please try again later.</p>
                            </div>
                        ) : (
                            dishes.map(dish => (
                                <div key={dish._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold text-gray-800">{dish.name}</h3>
                                        {dish.user && (
                                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                                {dish.user.restaurantName || dish.user.name}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-gray-600 text-sm mb-3">{dish.description}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-lg font-bold text-indigo-600">₹{dish.price}</span>
                                        <button 
                                            onClick={() => addToCart(dish)}
                                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                        <ShoppingCart className="mr-2" /> Your Cart
                    </h3>
                    
                    {cart.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">Your cart is empty</p>
                    ) : (
                        <>
                            <div className="space-y-3 mb-4">
                                {cart.map(item => (
                                    <div key={item._id} className="flex justify-between items-center border-b pb-2">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-800">{item.name}</h4>
                                            <p className="text-sm text-gray-600">₹{item.price} each</p>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <button 
                                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                                className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                                            >-</button>
                                            <span className="w-8 text-center">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                                            >+</button>
                                            <button 
                                                onClick={() => removeFromCart(item._id)}
                                                className="text-red-500 hover:text-red-700 ml-2"
                                            >×</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="border-t pt-4">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-lg font-bold">Total:</span>
                                    <span className="text-xl font-bold text-indigo-600">₹{getTotalPrice()}</span>
                                </div>
                                <button 
                                    onClick={placeOrder}
                                    className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
                                >
                                    Place Order
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const CustomerOrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/orders/my-orders', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (response.ok) {
                setOrders(data);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin w-8 h-8" /></div>;
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h2>
            
            {orders.length === 0 ? (
                <div className="text-center py-8">
                    <ClipboardList className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No orders yet</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map(order => (
                        <div key={order._id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-gray-800">Order #{order.orderId}</h3>
                                <span className={`px-3 py-1 rounded-full text-sm ${
                                    order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                    order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-blue-100 text-blue-800'
                                }`}>
                                    {order.status}
                                </span>
                            </div>
                            <div className="text-sm text-gray-600 mb-2">
                                {new Date(order.orderTime).toLocaleDateString()} at {new Date(order.orderTime).toLocaleTimeString()}
                            </div>
                            <div className="space-y-1 mb-3">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex justify-between">
                                        <span>{item.name} x {item.quantity}</span>
                                        <span>₹{item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between items-center border-t pt-2">
                                <span className="font-semibold">Total: ₹{order.total}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default App;

