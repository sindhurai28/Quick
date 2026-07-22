const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema(
  {
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    lastMessage: {
      type: String,
      default: "",
    },

    unreadBuyer: {
      type: Number,
      default: 0,
    },

    unreadSeller: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate conversations for the same buyer-product pair
conversationSchema.index(
  { buyer: 1, product: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "Conversation",
  conversationSchema
);