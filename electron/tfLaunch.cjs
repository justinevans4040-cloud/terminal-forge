const crypto = require("crypto");
const http = require("http");
const { FORGEFRONT_INBOUND_IDS } = require("./inboundAllowlist.cjs");

const LEARNING_CORE_SCHEMA_ID = "forgefront.learning.core/v1";
const DEV_HMAC_SECRET = "forgefront-tf-dev-hmac-v1-not-for-store";
const EVIDENCE_PORT = 17321;

function getHmacSecret() {
  const env = process.env.FORGEFRONT_TF_HMAC_SECRET;
  return env && env.length >= 16 ? env : DEV_HMAC_SECRET;
}

function signPayload(payload, secret = getHmacSecret()) {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

function verifyPayload(payload, signature, secret = getHmacSecret()) {
  const expected = signPayload(payload, secret);
  if (expected.length !== signature.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

function fromBase64Url(encoded) {
  return Buffer.from(encoded, "base64url").toString("utf8");
}

function toBase64Url(text) {
  return Buffer.from(text, "utf8").toString("base64url");
}

function assertTokenHasNoCommands(claims) {
  const serialized = JSON.stringify(claims).toLowerCase();
  const banned = ["cmd.exe", "/bin/sh", "powershell -", "&&", "| bash"];
  for (const token of banned) {
    if (serialized.includes(token)) {
      throw new Error("Launch token must not embed shell command material");
    }
  }
}

function verifyLaunchToken(token, secret = getHmacSecret()) {
  const dot = token.lastIndexOf(".");
  if (dot < 1) throw new Error("Malformed launch token");
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!verifyPayload(payload, sig, secret)) {
    throw new Error("Launch token signature invalid");
  }
  const claims = JSON.parse(fromBase64Url(payload));
  if (claims.kind !== "lab_launch_token_claims" || claims.schema_id !== LEARNING_CORE_SCHEMA_ID) {
    throw new Error("Unsupported launch token schema");
  }
  if (claims.audience !== "terminal-forge") {
    throw new Error("Launch token audience mismatch");
  }
  assertTokenHasNoCommands(claims);
  const exp = Date.parse(claims.exp);
  if (!Number.isFinite(exp) || exp < Date.now()) {
    throw new Error("Launch token expired");
  }
  if (!FORGEFRONT_INBOUND_IDS.has(claims.scenario_id)) {
    throw new Error(`Scenario not allowlisted: ${claims.scenario_id}`);
  }
  return claims;
}

function parseLaunchUri(uri) {
  const parsed = new URL(uri);
  if (parsed.protocol !== "terminalforge:" || parsed.hostname !== "launch") {
    throw new Error("Launch URI must be terminalforge://launch?token=...");
  }
  const token = parsed.searchParams.get("token");
  if (!token) throw new Error("Launch URI missing token");
  return verifyLaunchToken(decodeURIComponent(token));
}

function createLabEvidence({ launchId, scenarioId, checkId, detail, score = 1 }) {
  const unsigned = {
    schema_id: LEARNING_CORE_SCHEMA_ID,
    schema_version: 1,
    kind: "lab_evidence",
    launch_id: launchId,
    scenario_id: scenarioId,
    checks: [{ check_id: checkId, passed: true, detail }],
    score,
    artifact_refs: [],
    completed_at: new Date().toISOString(),
    completion_signature: undefined,
  };
  const signature = signPayload(toBase64Url(JSON.stringify(unsigned)));
  return { ...unsigned, completion_signature: signature };
}

function postEvidence(evidence) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(evidence);
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port: EVIDENCE_PORT,
        path: "/evidence",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ ok: true, status: res.statusCode });
          } else {
            reject(new Error(`Evidence listener returned ${res.statusCode}`));
          }
        });
      },
    );
    req.on("error", reject);
    req.end(body);
  });
}

module.exports = {
  parseLaunchUri,
  verifyLaunchToken,
  createLabEvidence,
  postEvidence,
  FORGEFRONT_INBOUND_IDS,
};
