const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const fs = require("fs");


exports.extractText = async (file) => {
    const { mimetype, path } = file;


    if (mimetype === "application/pdf") {
        const buffer = fs.readFileSync(path);
        const data = await pdfParse(buffer);
        return data.text;
    }


    if (mimetype.includes("word") || mimetype.includes("officedocument")) {
        const result = await mammoth.extractRawText({ path });
        return result.value;
    }


    throw new Error("Unsupported file type");
};