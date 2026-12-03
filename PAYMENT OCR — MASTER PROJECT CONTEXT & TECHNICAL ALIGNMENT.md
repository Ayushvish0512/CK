# PAYMENT OCR — MASTER PROJECT CONTEXT & TECHNICAL ALIGNMENT

**Project:** Mirage Payment OCR  
**Document Type:** Master Technical Context & Development Instructions  
**Current Scope:** Version 1 (MVP)  
**Future Scope:** Version 2 (Enhancements)

**Purpose:** Establish one common technical understanding across Frontend, Backend and AI/Model Development agents. This document is the project's source of truth.

**Important Instructions:**
- Follow the current Version 1 scope.
- Do not introduce technologies or features that are planned for Version 2.
- Do not independently change the agreed architecture, API contract or JSON structure.
- If something is unknown or not implemented, write TBD.
- Clearly distinguish implemented functionality, proposed functionality and assumptions.
- Do not claim that something works without verifying it in the actual code.
- use base64 to break the image and backwill rebuild that and we will use TCP
- TCP — Reliable delivery
- Checks whether data is received.
- Retransmits lost data.
- Maintains packet order.
- Used by traditional HTTPS (HTTP/1.1 and HTTP/2).
Use it for: APIs, payments, database operations, file uploads and downloads.

---

# 1. PROJECT OVERVIEW

## What are we building?

We are building a lightweight Payment OCR web application using **Mirage Vision as the only AI/OCR model**.

The application allows users to upload multiple payment screenshots or receipt images, process them through the Mirage model, view the complete JSON response on the frontend and download the extracted results.

The initial focus is payment-related images, including:
- UPI payment screenshots.
- PhonePe payment receipts.
- Google Pay payment screenshots.
- Paytm payment receipts.
- Other payment application screenshots.
- General payment receipts and transaction images.

The objective is to extract information from payment images and make the output accessible in a structured JSON format.

## Core principle

Version 1 should remain simple:

**Upload → Queue → Process → Mirage OCR → Display Complete JSON → Download JSON**

We are not building a complex AI agent or an accounting platform in this version.

---

# 2. VERSION STRATEGY

We will develop this application in two versions.

## Version 1 — Current MVP

The only objective is to make Mirage-based payment OCR work reliably.

Features:
1. Image upload.
2. Multiple-image upload.
3. Image previews.
4. Upload identification.
5. Sequential batch processing.
6. Mirage OCR and extraction.
7. Display complete model JSON output.
8. Per-image processing status.
9. Individual result viewing.
10. Combined JSON export for each image id.
11. Error handling.

### Strict Version 1 restrictions

- No LLM integration.
- No Qwen integration.
- No external AI APIs.
- No Supabase.
- No PostgreSQL requirement.
- No additional OCR models.
- No Whisper/STT.
- No TTS.
- No separate segmentation model.
- No unnecessary background worker infrastructure.
- No complex authentication unless separately required.

### Model file

We will use only:

`Model/mirage.cact`

Approximate size: 21.6 MB.

This is the selected inference asset for Version 1.

Other locally available files, such as `mirage.safetensors`, are not part of the current deployment requirement.

Do not download or load additional model weights without approval.

## Version 2 — Future Enhancements

These features are planned but must not be implemented as part of Version 1 unless explicitly approved.

| Feature | Purpose |
|---|---|
| Supabase | Persistent database for users, uploads and OCR results |
| Persistent file storage | Store original payment images |
| Upload history | View previously processed images |
| Mirage object detection improvements | Identify payment-specific visual elements |
| Text-region detection | Locate important transaction fields |
| Segmentation | Isolate payment information regions |
| Payment-specific dataset | Build a labelled payment screenshot dataset |
| Model fine-tuning research | Improve domain-specific extraction |
| Confidence-based validation | Identify uncertain extracted fields |
| Field-level correction | Allow users to correct OCR mistakes |
| Advanced batch processing | Background jobs and larger upload batches |
| User authentication | Secure individual user accounts |
| Analytics dashboard | Processing and extraction accuracy |
| Export enhancements | CSV, Excel and other formats |
| Speech input/output | Optional accessibility features |

Version 2 may introduce additional services or models after their requirements and resource costs have been evaluated.

**Do not let Version 2 requirements complicate Version 1.**

---

# 3. CURRENT TECHNOLOGY STACK

| Component | Technology / Tool | Purpose | Version |
|---|---|---|---|
| Frontend | React + Vite | Web application | V1 |
| UI Framework | Tailwind CSS | Styling | V1 |
| UI Components | shadcn/ui | Interface components | V1 |
| Animations | Framer Motion | UI animations | V1 |
| Backend | FastAPI + Python | API and OCR processing | V1 |
| OCR Engine | cactus.Mirage | Image-to-text and structured extraction | V1 |
| Model | mirage.cact | Mirage inference weights | V1 |
| Database | None / TBD | No persistent database requirement | V1 |
| File Storage | Temporary backend storage | Processing uploaded images | V1 |
| Batch Processing | Sequential | One image processed at a time | V1 |
| API Communication | HTTP fetch + FormData | Frontend/backend communication | V1 |
| JSON Processing | Python JSON + JavaScript JSON | Processing and displaying model responses | V1 |
| Deployment | TBD | Production hosting | V1 |
| Persistent Database | Supabase | Store records and history | V2 |
| Persistent Storage | Supabase Storage or alternative | Original image storage | V2 |

## Infrastructure constraints

Our preference is:
- Free and open-source technologies.
- No mandatory credit card.
- No paid per-request AI APIs.
- Low RAM consumption.
- CPU-compatible inference.
- Docker compatibility where required.
- Simple deployment and maintenance.
- Avoid unnecessary services and dependencies.

Render free tier has limited memory. Do not introduce multiple heavy services into one instance.

---

# 4. USER JOURNEY — VERSION 1

The frontend must provide a straightforward upload and results experience.

| Step | User Action | System Response | Expected Output |
|---|---|---|---|
| 1 | Open application | Loads Payment OCR page | Empty upload interface |
| 2 | Upload images | Validates file types and creates queue entries | Image previews |
| 3 | Identify uploads | Assigns a unique upload ID to each image | Upload ID + original filename |
| 4 | Start processing | Begins sequential OCR processing | First image marked processing |
| 5 | OCR extraction | Frontend sends image to `/extract` | Mirage processes the image |
| 6 | Receive response | Backend returns complete JSON output | JSON linked to correct upload |
| 7 | Review progress | Frontend updates processing statuses | Done / Error / Queued |
| 8 | View results | Displays complete JSON response | Full model output |
| 9 | Download results | Combines successful results | JSON download |

## Upload identification requirement

Every uploaded image must have its own unique upload ID.

The original filename must also be preserved.

Example:

| Upload ID | Original filename | Status |
|---|---|---|
| UP-001-datetimesec | phonepe_receipt.png | Done |
| UP-002-datetimesec | gpay_payment.jpg | Processing |
| UP-003-datetimesec | paytm_receipt.webp | Queued |

The ID must remain associated with the image throughout the entire processing lifecycle.

The frontend must never accidentally associate one image's response with another image.

Use a generated unique ID, preferably UUID-based, rather than relying on the filename.

Example internal representation:

{
  "upload_id": "UP-001-datetimesec",
  "filename": "phonepe_receipt.png",
  "status": "queued",
  "result": null,
  "error": null
}

This is the frontend queue representation, not necessarily the backend API response.

---

# 5. CORE FUNCTIONALITY — VERSION 1

## 5.1 File Upload

Expected behaviour:
- Allow multiple image selection.
- Maximum 10 images per batch initially.
- Support PNG, PDF, JPG, JPEG and WEBP.
- Validate file types and ristrict to these only .
- Show image preview thumbnails.
- Preserve original filenames.
- Assign unique upload IDs.
- Allow removal of queued images before processing.

File size limits: TBD.

## 5.2 Batch Processing

Processing strategy: Sequential frontend-driven processing.

Workflow:

1. User selects multiple images.
2. Frontend creates an upload queue.
3. Every image receives a unique upload ID.
4. User clicks Start OCR Processing.
5. Frontend sends the first image to `/extract`.
6. Frontend waits for its response.
7. Frontend saves the response against the corresponding upload ID.
8. Frontend proceeds to the next image.
9. Processing continues until all images are completed or an error/abort condition occurs.

Do not introduce parallel processing in Version 1.

## 5.3 OCR Extraction

The backend uses:

`cactus.Mirage`

Model file:

`Model/mirage.cact`

The backend must:
- Receive the uploaded image.
- Receive the extraction form schema.
- Temporarily save the image if required by the SDK.
- Run Mirage extraction.
- Capture the complete actual model response.
- Return the result as JSON.
- Clean up temporary files after processing.

Do not add an LLM or external OCR service.

## 5.4 Error Handling

Handle:
- Unsupported file type.
- Invalid image.
- Empty file.
- Image processing failure.
- Mirage inference failure.
- Invalid extraction schema.
- Backend unavailable.
- Network timeout.
- Unexpected response format.

Errors must be associated with the correct upload ID and filename.

A failed image should not silently appear as successfully processed.

Whether processing should stop or continue after an individual image error must be consistent across frontend and backend. Initial default: record the error and continue with the next image.

## 5.5 Progress Tracking

Show:
- Individual image status.
- Individual progress where measurable.
- Overall batch progress.
- Completed image count.
- Failed image count.
- Remaining image count.

Statuses:

- queued
- processing
- done
- error

Do not invent progress percentages based on model output. If actual internal inference progress is unavailable, show a processing indicator rather than false progress.

## 5.6 Complete JSON Output

**This is a mandatory Version 1 feature.**

We want to inspect the complete JSON output returned by Mirage, not only a small set of predefined payment fields.

The frontend must:
- Display the complete response for each image.
- Preserve nested objects.
- Preserve arrays.
- Preserve numeric values.
- Preserve confidence/probability fields if returned.
- Preserve reasoning or metadata if returned.
- Avoid silently removing unknown fields.
- Provide a readable JSON viewer.
- Allow copying individual JSON results.

The frontend may separately display selected payment fields for readability, but the complete original JSON must remain accessible.

Do not reduce the response to only Merchant, Amount, Date and Transaction ID.

## 5.7 Download / Export

Provide:

1. Individual JSON download.
2. Combined JSON download for the entire batch.

Suggested filename:

`mirage-vision-ocr-results.json`

The combined export should include:
- Upload ID.
- Original filename.
- Processing status.
- Complete Mirage result.
- Error information where applicable.

Failed uploads should be represented explicitly rather than silently omitted.

---

# 6. FRONTEND–BACKEND CONTRACT

The API contract must be shared between both teams.

## 6.1 Upload API

Endpoint:

`POST /extract`

Content type:

`multipart/form-data`

Parameters:

| Parameter | Type | Required |
|---|---|---|
| file | UploadFile | Yes |
| form | JSON string | Yes |

The frontend must send the actual extraction schema.

Do not send an empty `{}` unless explicitly testing the model without a schema.

The upload ID should be maintained by the frontend. If backend-level upload tracking is required, it can be passed as an additional agreed parameter.

## 6.2 Processing API

Version 1:

`POST /extract`

One request per image.

The frontend manages the queue and waits for each response.

No separate job queue is required.

## 6.3 Status API

No dedicated status API in Version 1.

Frontend derives the status from:
- Queue state.
- Request initiation.
- Successful HTTP response.
- Failed HTTP response.

## 6.4 Result API

The `/extract` endpoint returns the actual Mirage extraction result.

The backend must not unnecessarily transform or discard model output.

Proposed response envelope:

{
  "filename": "phonepe_receipt.png",
  "form": {},
  "reasoning": "...",
  "form_probs": {}
}

Important:
- `form` is the extracted result.
- `reasoning` is included if returned by Mirage.
- `form_probs` is optional and must only be included if supported by the installed SDK.
- Other useful model output fields should be preserved where appropriate.

The exact response must be verified against actual backend execution.

## 6.5 Frontend upload mapping

The frontend maintains the following relationship:

{
  "upload_id": "UP-001",
  "filename": "phonepe_receipt.png",
  "status": "done",
  "result": {
    "filename": "phonepe_receipt.png",
    "form": {},
    "reasoning": "..."
  },
  "error": null
}

This is the frontend's internal state structure.

The frontend must use `upload_id` as the stable identity for each queue entry.

## 6.6 JSON Response Schema (V.2)

The existing payment field schema is:

{
  "Merchant": {
    "type": "string",
    "description": "Merchant or business name"
  },
  "Transaction ID": {
    "type": "string",
    "description": "Unique transaction identifier"
  },
  "Amount": {
    "type": "number",
    "description": "Transaction amount"
  },
  "Date": {
    "type": "string",
    "description": "Transaction date"
  },
  "Time": {
    "type": "string",
    "description": "Transaction time"
  },
  "Payment Method": {
    "type": "string",
    "description": "Payment method"
  },
  "Location": {
    "type": "string",
    "description": "Transaction location"
  },
  "Tax": {
    "type": "number",
    "description": "Tax amount if visible"
  }
}

This is the existing frontend/backend alignment schema, subject to validation against Mirage's supported field types.

Do not assume that every field will always be present.

Do not invent values for missing information.

A missing tax field must not automatically be interpreted as zero.

## 6.7 Error Response Format (v.1)

Expected FastAPI error response:

{
  "detail": "Unable to process image"
}

The frontend should display an understandable error and preserve the corresponding upload ID.

---

# 7. AI / MIRAGE DEVELOPMENT DIRECTION

## 7.1 Current model

Mirage is the only AI model in Version 1.

Selected file:

`Model/mirage.cact`

Approximate size: 21.6 MB.

Other available local assets:
- mirage.safetensors
- config.json
- README.md
- .gitattributes

Only `mirage.cact` is selected for the current application.

Do not replace or retrain the model without an approved development plan.

## 7.2 Current AI responsibility

Mirage handles image-based extraction using its supported inference capabilities.

The initial focus is:
- Text extraction.
- Payment information extraction.
- Image understanding.
- Structured form output.

Any additional object detection or segmentation behaviour must be verified through the installed Mirage SDK.

Do not claim that a capability works merely because it is described in a model overview.

## 7.3 Future AI improvements — Version 2

Investigate:

1. Payment-specific image classification.
2. Text detection and bounding boxes.
3. Amount and transaction-ID region identification.
4. Payment status recognition.
5. Object detection.
6. Useful payment-region segmentation.
7. Screenshot quality detection.
8. Payment-specific labelled datasets.
9. Fine-tuning feasibility.
10. Confidence-based field validation.

These are research and enhancement objectives, not mandatory Version 1 deliverables.

---

# 8. DATA QUALITY AND PAYMENT RULES (V.2)

Accuracy is more important than filling every field.

Rules:

- Never invent missing transaction fields.
- Preserve original transaction IDs.
- Preserve the amount exactly.
- Preserve currency where visible.
- Do not confuse transaction date with screenshot date.
- Do not confuse payer and payee.
- Do not assume tax is zero when not displayed.
- Distinguish success, failed, pending, processing and unknown when supported by evidence.
- Use null or an explicitly agreed missing-value representation when a field cannot be extracted.
- Preserve the original model response.
- Flag ambiguous results for user review.

**Security and verification:**

A screenshot displaying payment success is not independent proof that money has reached a bank account.

The application is an OCR and information-extraction system, not a payment verification gateway.

---

# 9. RESPONSIBILITIES

## Frontend Agent

Responsible for:
- PaymentOCR.tsx
- HowItsMakePaymentOCR.tsx
- Home.tsx project card
- App.tsx routes
- Wakeup.tsx configuration

Tasks:
- Upload interface.
- Image previews.
- Unique upload ID generation.
- Original filename mapping.
- Queue management.
- Sequential API calls.
- Processing statuses.
- Complete JSON viewer.
- Individual result viewer.
- Copy JSON.
- Individual JSON download.
- Combined JSON download.
- Error handling.

## Backend Agent

Responsible for:
- FastAPI application.
- `/extract` endpoint.
- Mirage SDK integration.
- Model loading.
- Extraction schema handling.
- Temporary image storage.
- Complete JSON response.
- Error handling.
- Resource optimisation.

Tasks:
- Use only `mirage.cact` in Version 1.
- Ensure model is not unnecessarily reloaded per request.
- Verify the actual Mirage SDK response.
- Preserve useful returned model fields.
- Clean temporary files.
- Keep the backend compatible with limited-memory hosting.

## AI / Model Development

Responsible for:
- Understanding Mirage's actual capabilities.
- Testing payment screenshot extraction.
- Measuring field accuracy.
- Identifying extraction errors.
- Evaluating detection and segmentation capabilities.
- Investigating Version 2 fine-tuning possibilities.

Do not introduce another model into Version 1.

---

# 10. PENDING DECISIONS (V.2)

The following items must be confirmed through code inspection or team discussion.

| Item | Current Position |
|---|---|
| Backend production URL | TBD |
| Frontend environment variable | Prefer `VITE_API_BASE_URL` |
| Database | Not required in V1 |
| Supabase | Planned for V2 |
| Persistent image storage | Not required in V1 |
| Upload ID format | UUID-based recommended |
| Maximum image count | 10 |
| Maximum file size | TBD |
| Actual Mirage response fields | Verify |
| `form_probs` support | Verify |
| `/predict-batch` | Optional / not required currently |
| Cancellation behaviour | TBD |
| Deployment configuration | TBD |
| Mirage object detection in current SDK | Verify |
| Mirage segmentation in current SDK | Verify |

---

# 11. DEVELOPMENT AND COMMUNICATION INSTRUCTIONS

All agents must follow these rules.

### Architecture
1. Version 1 must remain Mirage-only.
2. No LLM integration.
3. No Supabase integration in Version 1.
4. Use only the selected `mirage.cact` model file.
5. No additional AI model downloads without approval.
6. Do not introduce unnecessary backend services.

### Code quality
1. Keep the repository clean.
2. Avoid duplicate API implementations.
3. Avoid unnecessary dependencies.
4. Preserve existing working functionality.
5. Use environment variables for deployment configuration.
6. Keep frontend and backend response contracts consistent.
7. Do not hardcode production URLs.

### API and JSON
1. Do not silently remove Mirage response fields.
2. Maintain upload ID and filename mapping.
3. Return valid JSON.
4. Handle null and missing values correctly.
5. Keep errors associated with the correct image.
6. Do not change the API contract without communicating with the other team.

### Reporting format

When an agent completes work, report:

- What was implemented?
- Which files were changed?
- Which API or component was affected?
- What was tested?
- What is working?
- What is not working?
- What remains TBD?
- Are any changes required from the other team?

### Important

Do not confuse proposed features with completed features.

Do not assume that a technology has been integrated simply because it appears in this document.

---

# 12. FINAL PROJECT UNDERSTANDING

**What are we building?**

A lightweight web-based Payment OCR application using Mirage Vision, allowing users to upload multiple payment images, extract information, inspect complete JSON responses and export results.

**What technologies are we using?**

React, Vite, Tailwind CSS, shadcn/ui, Framer Motion, FastAPI, Python and cactus.Mirage.

**Which model are we using?**

Only `mirage.cact`, approximately 21.6 MB.

**Are we using an LLM?**

No.

**Are we using Supabase?**

No, not in Version 1. It is planned for Version 2.

**How does the complete workflow operate?**

User uploads images → frontend generates upload IDs → frontend creates the image queue → frontend sends images sequentially → FastAPI processes each image through Mirage → backend returns JSON → frontend maps results to upload IDs and filenames → user views complete JSON → user downloads individual or combined results.

**What is the Version 1 priority?**

Reliable image processing, correct upload identification, accurate extraction, complete JSON visibility and dependable exports.

**What is the Version 2 priority?**

Persistence, user accounts, Supabase, advanced visual detection, segmentation, payment-specific improvements and fine-tuning research.

**Final development principle:**

Build the smallest reliable working Payment OCR application first. Improve accuracy and add complexity only when actual testing demonstrates a need.

This document is the shared project context for all agents. Any proposed architectural change must be documented and agreed upon before implementation.