const Contract = require("../models/Contract");
const { extractText } = require("../services/extractService");
const { processContract } = require("../services/aiService");
const { chunkText } = require("../utils/common");
const { processGptModel } = require("../services/gptService");


exports.uploadContract = async (req, res) => {
    try {
        const file = req.file;
        const extractedText = await extractText(file);
        const processedJson = await processContract(extractedText);


        const contract = await Contract.create({
            userId: req.user.id,
            originalText: extractedText,
            processedJson,
        });


        res.json({ contract });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.getMyContracts = async (req, res) => {
    const contracts = await Contract.find({ userId: req.user.id });
    res.json({ contracts });
};