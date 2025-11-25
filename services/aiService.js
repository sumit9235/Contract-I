const OpenAI = require("openai");
const client = new OpenAI({ apiKey: process.env.OPENAI_KEY });

const { chunkText, deepMerge } = require("../utils/common");

exports.processContract = async (contractText) => {

    // Split contract into chunks of ~4000 chars
    const chunks = chunkText(contractText, 4000);

    const systemPrompt = `
You are an advanced contract extraction engine specialized in Indian Leave & License agreements.

Extract ALL available data using EXACTLY this JSON shape:

{
  "summary": "",
  "risks": [],
  "index_data": {
    "date": "",
    "index": "",
    "sro_name": "",
    "document_no": "",
    "registration_no": "",
    "village": "",
    "article": "",
    "deposit": "",
    "license_fee": "",
    "leave_license_months": "",
    "area": "",
    "property_description": ""
  },
  "parties": {
    "licensor": {
      "name": "",
      "age": "",
      "address": "",
      "pan": "",
      "poa_holder": {
        "name": "",
        "age": "",
        "address": "",
        "pan": ""
      }
    },
    "licensees": [
      {
        "name": "",
        "age": "",
        "address": "",
        "pan": ""
      }
    ]
  },
  "contract_terms": {
    "period": {
      "start": "",
      "end": "",
      "months": ""
    },
    "rent": "",
    "deposit": "",
    "payment_schedule": "",
    "maintenance": "",
    "electricity": "",
    "use": "",
    "alteration": "",
    "no_tenancy_rights": "",
    "inspection": "",
    "cancellation": "",
    "possession": "",
    "miscellaneous": ""
  },
  "financials": {
    "stamp_duty": "",
    "registration_fee": "",
    "payment_transactions": [
      {
        "type": "",
        "amount": "",
        "transaction_id": "",
        "date": ""
      }
    ]
  },
  "uidai_verification": [
      {
        "party_type": "",
        "name": "",
        "admission_datetime": "",
        "verification_datetime": "",
        "uidai_details": ""
      }
  ],
  "witnesses": [
    {
      "name": "",
      "address": ""
    }
  ],
  "schedules": {
    "schedule_I": "",
    "schedule_II": []
  },
  "photos_and_thumbs": [
    {
      "party": "",
      "photo": "",
      "thumb": ""
    }
  ],
  "page_footer": [],
  "metadata": {
    "missing_fields_detected": [],
    "extracted_fields_count": 0
  }
}

RULES:
1. Extract EVERYTHING from THIS CHUNK ONLY.
2. Do NOT hallucinate: leave missing fields blank.
3. ALWAYS return STRICT JSON ONLY.
4. Keep the JSON structure EXACT.
`;

    // Initial empty skeleton
    let finalJson = {
        summary: "",
        risks: [],
        index_data: {},
        parties: {},
        contract_terms: {},
        financials: {},
        uidai_verification: [],
        witnesses: [],
        schedules: {},
        photos_and_thumbs: [],
        page_footer: [],
        metadata: { missing_fields_detected: [], extracted_fields_count: 0 }
    };

    try {
        // 📌 Process each chunk separately
        for (const chunk of chunks) {

            const response = await client.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: `Extract structured data ONLY from this chunk:\n\n${chunk}` }
                ],
                temperature: 0,
            });

            const content = response.choices[0].message.content;

            let json;

            try {
                json = JSON.parse(content);
            } catch (err) {
                console.log("JSON parse error for chunk, skipping:", err.message);
                continue;
            }

            finalJson = deepMerge(finalJson, json);
        }

        return finalJson;

    } catch (err) {
        return { error: err.message || "Unknown error" };
    }
};
