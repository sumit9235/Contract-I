const axios = require("axios");

exports.analyzeWithLlama = async (text) => {
    try {
        const payload = {
            model: "llama3.2:1b",   // the model you installed
            prompt: `You are an advanced contract extraction engine specialized in Indian Leave & License agreements.
Extract EVERY piece of actionable data.

Return ONLY STRICT JSON.

JSON Structure:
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

Rules:
1. Extract EVERYTHING available in the contract.
2. If something is missing, list it in missing_fields_detected.
3. DO NOT hallucinate—leave field blank if not present.
4. Maintain lists exactly as per JSON schema.
5. Output ONLY JSON and nothing else.

Extract ALL structured data from the following Indian Leave & License Agreement.

Return STRICT JSON only.
${text}
`
        };

        const response = await axios.post(
            "http://localhost:11434/api/generate",
            payload,
            { responseType: "json" }
        );

        return JSON.parse(response.data.response);

    } catch (err) {
        console.error("LLAMA ERROR:", err.message);
        throw err;
    }
};
