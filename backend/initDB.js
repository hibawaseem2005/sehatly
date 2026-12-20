
import mongoose from "mongoose";
import dotenv from "dotenv";

import User from "./models/user.js";
import Admin from "./models/admin.js";
import Vendor from "./models/vendor.js";
import VendorRequest from "./models/VendorRequest.js";
import Medicine from "./models/medicine.js";
import Order from "./models/orders.js";
import OrderDetail from "./models/orderdetails.js";
import Payment from "./models/payment.js";
import Reminder from "./models/Reminder.js";
import Incompatible from "./models/Incompatible.js";
import Request from "./models/requestRoutes.js";

dotenv.config();

const models = [
    User,
    Admin,
    Vendor,
    VendorRequest,
    Medicine,
    Order,
    OrderDetail,
    Payment,
    Reminder,
    Incompatible,
    Request
];

async function initializeDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        for (const model of models) {
            await model.createCollection();
            await model.createIndexes();

            console.log(
                "Collection ready:",
                model.collection.name
            );
        }

        console.log("Database initialized successfully!");

    } catch (error) {
        console.error("Database error:", error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

initializeDatabase();
