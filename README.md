# Conversational Commerce API Tester

A high-fidelity technical playground built with **Next.js** and the **@will-and/design-system**. This application serves as a testing hub for conversational commerce APIs, allowing developers to simulate payloads, view multi-format request snippets, and inspect live responses.

## Overview

The API Tester provides a specialized environment for interacting with:
- **Meta (Instagram)**: Messaging Send API.
- **Maya**: Payment Checkout and Link generation.
- **PayMongo**: E-wallet (GCash, Maya) and QR Ph source creation.

Key features include:
- **Focused UI**: Centered 28rem container for a professional "technical document" feel.
- **Multi-Format View**: Instantly view requests as JSON, cURL, or React-ready Axios code.
- **Persistence**: API keys are securely stored in your browser's `localStorage`.
- **CORS Proxy**: Built-in API proxy to handle external requests without cross-origin issues.

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd api-gateway
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Access the app**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Configurations

### 1. Meta (Instagram)
- **Configuration**: Requires a **Page Access Token** from the Meta Developers Portal.
- **Action**: Sends a text message to a specific Instagram User ID via the `Send API`.
- **Sample Request (JSON)**:
  ```json
  {
    "recipient": { "id": "USER_ID" },
    "message": { "text": "Hello world" }
  }
  ```

### 2. Maya
- **Configuration**: Requires a **Public Key** and **Secret Key** from your Maya Dashboard (Sandbox or Production).
- **Action**: Creates a checkout session for a specific amount and currency.
- **Sample Request (JSON)**:
  ```json
  {
    "totalAmount": {
      "value": 100.00,
      "currency": "PHP"
    },
    "redirectUrl": {
      "success": "https://example.com/success",
      "failure": "https://example.com/failure",
      "cancel": "https://example.com/cancel"
    }
  }
  ```

### 3. PayMongo
- **Configuration**: Requires a **Secret Key**.
- **Action**: Generates a payment source for e-wallets (GCash, Maya) or QR Ph.
- **Sample Request (JSON)**:
  ```json
  {
    "data": {
      "attributes": {
        "amount": 10000,
        "currency": "PHP",
        "type": "gcash"
      }
    }
  }
  ```

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Design System**: @will-and/design-system
- **Icons**: Lucide React
- **HTTP Client**: Native Fetch (via Proxy) / Axios (Examples)
