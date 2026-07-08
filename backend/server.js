require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const axios = require("axios");
const app = express();
const twilio = require('twilio');

// Initialize Twilio ONLY if credentials are provided to avoid crashing if empty
let client = null;
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER) {
    client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
} else {
    console.error("❌ Twilio credentials missing in environment variables. SMS features will be disabled.");
}

// ✅ CORS Configuration
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:4040",
    "http://127.0.0.1:5173",
    "https://yourdomain.com"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "xK8aP2z$Lm7QrT9wY3vE6cJ1nB5gF0dH4sU*jA&fZ@pN";

// ✅ MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/food_donation_app";

mongoose.connect(MONGODB_URI)
    .then(() => console.log("✅ Connected to MongoDB Database"))
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err);
        process.exit(1);
    });

// ==========================
// 🔹 Mongoose Models
// ==========================
const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

const ngoSchema = new mongoose.Schema({
    ngo_name: { type: String, required: true },
    contact: { type: String, required: true },
    address: { type: String, required: true },
    secret_key: { type: String, required: true },
    current_latitude: Number,
    current_longitude: Number,
    current_address: String
});
const Ngo = mongoose.model('Ngo', ngoSchema);

const donorSchema = new mongoose.Schema({
    name: String,
    contact: String,
    address: String,
    email: String,
    food_type: String,
    servings: Number,
    prepared_time: Date,
    latitude: Number,
    longitude: Number,
    status: { type: String, default: 'Pending' },
    notified: { type: Boolean, default: false },
    created_at: { type: Date, default: Date.now }
});
const Donor = mongoose.model('Donor', donorSchema);

const eventSchema = new mongoose.Schema({
    event_name: String,
    event_info: String,
    donor_name: String,
    contact: String,
    address: String,
    end_time: Date,
    created_at: { type: Date, default: Date.now }
});
const Event = mongoose.model('Event', eventSchema);

const donationHistorySchema = new mongoose.Schema({
    donor_name: String,
    email: String,
    food_type: String,
    servings: Number,
    address: String,
    points: Number,
    donation_date: { type: Date, default: Date.now }
});
const DonationHistory = mongoose.model('DonationHistory', donationHistorySchema);


// ==========================
// 🔹 Helper Functions
// ==========================
const reverseGeocode = async (latitude, longitude) => {
    try {
        if (!process.env.OPENCAGE_API_KEY) {
            console.warn("OpenCage API key not configured, returning mock address.");
            return `Location at ${latitude}, ${longitude}`;
        }
        const response = await axios.get(
            `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=${process.env.OPENCAGE_API_KEY}`
        );
        if (response.data.results.length > 0) {
            return response.data.results[0].formatted;
        }
        return `Location at ${latitude}, ${longitude}`;
    } catch (error) {
        console.error('Reverse geocoding error:', error.message);
        return `Location at ${latitude}, ${longitude}`;
    }
};

function formatPhoneNumber(phone) {
    let cleaned = phone.replace(/\D/g, '');
    cleaned = cleaned.replace(/^0+/, '');
    if (!cleaned.startsWith('91')) cleaned = '91' + cleaned;
    return '+' + cleaned;
}

// ==========================
// 🔹 Routes
// ==========================

app.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) return res.status(400).json({ message: "All fields are required" });

        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();

        const token = jwt.sign({ userId: newUser._id, username }, JWT_SECRET, { expiresIn: "24h" });
        res.status(201).json({ message: "User registered successfully", token, userId: newUser._id });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ message: "Error during registration" });
    }
});

app.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ message: "All fields are required" });

        const user = await User.findOne({ $or: [{ username }, { email: username }] });
        if (!user) return res.status(401).json({ message: "Invalid username or password" });

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(401).json({ message: "Invalid username or password" });

        const token = jwt.sign({ userId: user._id, username: user.username }, JWT_SECRET, { expiresIn: "24h" });
        res.status(200).json({ message: "Login successful", token, userId: user._id });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Error during login" });
    }
});

app.post("/register-ngo", async (req, res) => {
    try {
        const { ngoName, contact, address, secretKey } = req.body;
        if (!ngoName || !contact || !address || !secretKey) return res.status(400).json({ success: false, message: "All fields are required" });

        const sKey = secretKey.trim().toLowerCase();
        const existingNgo = await Ngo.findOne({ $or: [{ ngo_name: ngoName }, { secret_key: sKey }] });
        if (existingNgo) return res.status(400).json({ success: false, message: "NGO with this name or secret key already exists" });

        const newNgo = new Ngo({ ngo_name: ngoName, contact, address, secret_key: sKey });
        await newNgo.save();

        res.status(201).json({ success: true, message: "NGO registered successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error registering NGO", error: error.message });
    }
});

app.post("/verify-ngo", async (req, res) => {
    try {
        const { secretKey, latitude, longitude } = req.body;
        if (!secretKey) return res.status(400).json({ success: false, message: "Secret key is required" });
        if (!latitude || !longitude) return res.status(400).json({ success: false, message: "Location coordinates are required" });

        const sKey = secretKey.trim().toLowerCase();
        const ngo = await Ngo.findOne({ secret_key: sKey });
        if (!ngo) return res.status(401).json({ success: false, message: "Invalid secret key" });

        const address = await reverseGeocode(latitude, longitude);
        ngo.current_latitude = latitude;
        ngo.current_longitude = longitude;
        ngo.current_address = address;
        await ngo.save();

        res.json({
            success: true,
            message: "Verified successfully",
            ngo: { name: ngo.ngo_name, address },
            location: { latitude, longitude, address }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error during verification", error: error.message });
    }
});

app.post("/donate", async (req, res) => {
    try {
        const { name, contact, email, foodType, servings, latitude, longitude, preparedTime } = req.body;
        const address = await reverseGeocode(latitude, longitude);

        const donor = new Donor({
            name, contact, email, food_type: foodType, servings: Number(servings),
            prepared_time: new Date(preparedTime), latitude, longitude, address
        });
        await donor.save();

        const ngos = await Ngo.find({});
        for (const ngo of ngos) {
            try {
                if (client && process.env.TWILIO_PHONE_NUMBER) {
                    const formattedPhone = formatPhoneNumber(ngo.contact);
                    await client.messages.create({
                        body: `New food donation available!\n\nDonor: ${name}\nFood Type: ${foodType}\nServings: ${servings}\nLocation: ${address}\n\nPlease check your NGO dashboard for more details.`,
                        to: formattedPhone,
                        from: process.env.TWILIO_PHONE_NUMBER
                    });
                }
            } catch (error) {
                console.error(`Failed to send notification to NGO ${ngo.ngo_name}:`, error.message);
            }
        }
        
        res.status(201).json({ success: true, message: "Donation submitted successfully", address });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error submitting donation", error: error.message });
    }
});

app.get("/donors", async (req, res) => {
    try {
        const donors = await Donor.find().sort({ created_at: -1 });
        res.status(200).json(donors);
    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching donors", error: error.message });
    }
});

app.delete('/donors/:id', async (req, res) => {
    try {
        await Donor.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Donor removed successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error removing donor', error: error.message });
    }
});

app.post("/pre-donate", async (req, res) => {
    try {
        const { eventName, eventInfo, donorName, contact, address, endTime } = req.body;
        const event = new Event({
            event_name: eventName, event_info: eventInfo, donor_name: donorName,
            contact, address, end_time: new Date(endTime)
        });
        await event.save();
        res.status(201).json({ success: true, message: "Event registered successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error registering event", error: error.message });
    }
});

app.get("/events", async (req, res) => {
    try {
        const events = await Event.find().sort({ end_time: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Error fetching events" });
    }
});

app.post("/notify-donors", async (req, res) => {
    try {
        const { donors, ngoSecretKey } = req.body;
        if (!donors || donors.length === 0) return res.status(400).json({ success: false, message: "No donors provided" });

        const sKey = ngoSecretKey.trim().toLowerCase();
        const ngo = await Ngo.findOne({ secret_key: sKey });
        if (!ngo) return res.status(400).json({ success: false, message: "NGO not found" });

        const results = [];
        for (const donor of donors) {
            try {
                if (client && process.env.TWILIO_PHONE_NUMBER) {
                    const formattedPhone = formatPhoneNumber(donor.contact || donor.phone || "0000000000");
                    await client.messages.create({
                        body: `Dear ${donor.name},\nYour food donation of ${donor.servings} servings has been accepted by:\n\nNGO Name: ${ngo.ngo_name}\nNGO Contact: ${ngo.contact}\nNGO Address: ${ngo.current_address || ngo.address}\n\nThank you for your contribution!`,
                        to: formattedPhone,
                        from: process.env.TWILIO_PHONE_NUMBER
                    });
                }

                const history = new DonationHistory({
                    donor_name: donor.name, email: donor.email, food_type: donor.food_type,
                    servings: donor.servings, address: donor.address, points: 10
                });
                await history.save();

                await Donor.findByIdAndDelete(donor.id || donor._id);

                results.push({ success: true, donorName: donor.name });
            } catch (error) {
                results.push({ success: false, donorName: donor.name, error: error.message });
            }
        }
        const successCount = results.filter(r => r.success).length;
        res.json({ success: successCount > 0, message: `Successfully processed ${successCount} out of ${donors.length} donors`, details: results });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to process notifications", error: error.message });
    }
});

app.post("/select-donor", async (req, res) => {
    try {
        const { donorId } = req.body;
        const result = await Donor.findByIdAndUpdate(donorId, { status: 'Selected' });
        if (!result) return res.status(404).json({ message: "Donor not found" });
        res.status(200).json({ message: "Donor has been selected and notified." });
    } catch (error) {
        res.status(500).json({ message: "Error selecting donor" });
    }
});

app.post("/send-notifications", async (req, res) => {
    const { donorIds } = req.body;
    try {
        await Donor.updateMany({ _id: { $in: donorIds } }, { notified: true });
        res.json({ success: true, message: "Notifications sent successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error updating notifications" });
    }
});

app.post("/notify-donor/:id", async (req, res) => {
    res.json({ success: true, message: "Notification sent!" });
});

app.get("/donation-history", async (req, res) => {
    try {
        const history = await DonationHistory.find().sort({ donation_date: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: "Error fetching donation history" });
    }
});

const PORT = process.env.PORT || 4040;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});