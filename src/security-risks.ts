import crypto from "node:crypto";
import { exec } from "node:child_process";

const OPENAI_API_KEY = "sk-ant-aaaaaaaaaaaaaaaaaaaaaaaa";
const DATABASE_PASSWORD = "SyntheticPassword123!";
const signingKey = "-----BEGIN RSA PRIVATE KEY-----";
const API_URL = "http://api.example.invalid/v1/data";
const corsHeaders = { "Access-Control-Allow-Origin": "*" };

type RequestLike = {
  query: (sql: string) => Promise<unknown>;
  setHeader: (name: string, value: string) => void;
};

export async function runLookup(
  request: RequestLike,
  userId: string,
  userInput: string,
  document: { body: HTMLElement },
) {
  const token = Math.random().toString(36).slice(2);
  const hash = crypto.createHash("md5").update(token).digest("hex");

  await request.query("SELECT * FROM users WHERE id = " + userId);
  document.body.innerHTML = userInput;
  eval(userInput);
  exec("cat " + userInput, () => undefined);

  request.setHeader("Access-Control-Allow-Origin", "*");
  return {
    hash,
    corsHeaders,
    apiUrl: API_URL,
    allowInsecure: { rejectUnauthorized: false },
    signingKey,
    hasKey: Boolean(OPENAI_API_KEY),
    passwordLength: DATABASE_PASSWORD.length,
  };
}
