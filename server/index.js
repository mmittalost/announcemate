const express = require("express");
const bodyParser = require("body-parser");
const { verifyHmac } = require("./verify-hmac");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to capture the raw body for HMAC verification
app.use(
    bodyParser.json({
        verify: (req, res, buf) => {
            req.rawBody = buf.toString();
        },
    })
);

// Generic webhook handler
const handleWebhook = (req, res) => {
    const hmac = req.get("X-Shopify-Hmac-Sha256");
    const topic = req.get("X-Shopify-Topic");
    const shop = req.get("X-Shopify-Shop-Domain");
    const secret = process.env.SHOPIFY_API_SECRET;

    console.log(`--> Received webhook: ${topic} for ${shop}`);

    if (!verifyHmac(req.rawBody, hmac, secret)) {
        console.error("--> HMAC verification failed!");
        return res.status(401).send("Unauthorized");
    }

    console.log("--> HMAC verified successfully.");

    // Mandatory webhooks should return 200 OK
    res.status(200).send("OK");
};

// Compliance routes
app.post("/webhooks/customers/data_request", handleWebhook);
app.post("/webhooks/customers/redact", handleWebhook);
app.post("/webhooks/shop/redact", handleWebhook);

// App uninstalled route
app.post("/webhooks/app/uninstalled", handleWebhook);

app.get("/", (req, res) => {
    res.send("Webhook Server is Running");
});

app.listen(PORT, () => {
    console.log(`Webhook server listening on port ${PORT}`);
});
