import express from 'express';
import { placeOrderCOD, placeOrderStripe, getAdminAllOrders, getUserOrders, updateOrderStatus, verifyStripe } from '../controllers/orderController.js';
import adminAuth from '../middleware/adminAuth.js';
import userAuth from '../middleware/auth.js'

const orderRouter = express.Router();

// Admin
orderRouter.post('/list', adminAuth, getAdminAllOrders);
orderRouter.post('/status', adminAuth, updateOrderStatus);

// User
orderRouter.post('/userOrders', userAuth, getUserOrders);

// Payments
orderRouter.post('/place', userAuth, placeOrderCOD);
orderRouter.post('/stripe', userAuth, placeOrderStripe);
orderRouter.post('/verifyStripe', userAuth, verifyStripe);

export default orderRouter;