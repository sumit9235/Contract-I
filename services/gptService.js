const { chunkText, deepMerge } = require("../utils/common");

exports.processGptModel = async (exportedtext) => {

    console.log('1')
    const chunks = chunkText(exportedtext, 4000);

    const prompt = `
        You are an extraction engine. Extract ONLY the following fields if present:

        {
        "index_data": {},
        "licensor": {},
        "licensees": [],
        "property_details": {},
        "contract_terms": {},
        "financials": {},
        "uidai_verification": [],
        "witnesses": [],
        "schedules": {}
        }

        If a field is not present in this chunk, leave it empty.
        Return ONLY JSON.
        `;

    try {
        let combined = {
            index_data: {},
            licensor: {},
            licensees: [],
            property_details: {},
            contract_terms: {},
            financials: {},
            uidai_verification: [],
            witnesses: [],
            schedules: {}
        };

        for (const chunk of chunks) {
            const resp = await callModel("gpt-3.5-turbo", {
                system: prompt,
                user: `Text:\n${chunk}`,
                temperature: 0
            });
            const json = JSON.parse(resp);

            combined = deepMerge(combined, json);
        }

        console.log('combined =>' . combined);
        return JSON.parse(combined);
    } catch (error) {

    }

}
