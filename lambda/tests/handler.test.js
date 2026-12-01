import { test } from "node:test";
import assert from "node:assert/strict";
import { handler } from "../index.js";

const launchEvent = {
  version: "1.0",
  session: {
    new: true,
    sessionId: "amzn1.echo-api.session.test",
    application: { applicationId: "amzn1.ask.skill.test" },
    user: { userId: "amzn1.ask.account.test" },
  },
  context: {
    System: {
      application: { applicationId: "amzn1.ask.skill.test" },
      user: { userId: "amzn1.ask.account.test" },
      apiEndpoint: "https://api.eu.amazonalexa.com",
    },
  },
  request: {
    type: "LaunchRequest",
    requestId: "amzn1.echo-api.request.test",
    timestamp: "2026-12-01T00:00:00Z",
    locale: "fr-FR",
  },
};

test("le handler n'attend pas de callback (runtime nodejs24.x)", () => {
  assert.ok(handler.length <= 2, `handler déclare ${handler.length} paramètres`);
});

test("le handler renvoie une promesse de réponse Alexa sur LaunchRequest", async () => {
  const result = handler(launchEvent, {});
  assert.ok(result instanceof Promise, "le handler doit renvoyer une promesse");
  const envelope = await result;
  assert.equal(envelope.version, "1.0");
  assert.match(envelope.response.outputSpeech.ssml, /Bonjour/);
  assert.equal(envelope.response.shouldEndSession, false);
});
