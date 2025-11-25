const { Schema, model } = require("mongoose");

const contractSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    originalText: String,
    processedJson: Object,
    createdAt: { type: Date, default: Date.now },
});

module.exports = model("Contract", contractSchema);
