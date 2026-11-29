import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  TRAINING_PREFERENCE_LABELS,
  TRAINING_PREFERENCE_OPTIONS,
  describeTrainingPreference,
  parseTrainingParam,
  usesOnlinePlatform,
} from "./constants";
import { inferApplicationKind } from "./lifecycle";
import { createAdmissionSchema } from "./schema";

describe("flexible delivery formats", () => {
  it("offers 1-to-1, small group, team and campus — not the legacy home option", () => {
    const values = TRAINING_PREFERENCE_OPTIONS.map((option) => option.value);
    assert.deepEqual(values, ["live-online", "group-online", "office-team", "in-center"]);
    assert.ok(!values.includes("home-onsite"));
  });

  it("still labels legacy home-onsite leads for staff", () => {
    assert.match(TRAINING_PREFERENCE_LABELS["home-onsite"], /legacy/i);
  });

  it("describes format, group size and platform for staff", () => {
    assert.equal(
      describeTrainingPreference({
        trainingPreference: "group-online",
        groupSize: 4,
        platformPreference: "zoom",
      }),
      "Small group live online · group of 4 · platform: Zoom"
    );
    assert.match(
      describeTrainingPreference({ trainingPreference: "live-online", wantsCounselling: true }),
      /wants free counselling first/
    );
  });

  it("only asks for an online platform on online formats", () => {
    assert.equal(usesOnlinePlatform("live-online"), true);
    assert.equal(usesOnlinePlatform("group-online"), true);
    assert.equal(usesOnlinePlatform("office-team"), true);
    assert.equal(usesOnlinePlatform("in-center"), false);
  });

  it("accepts ?training= deep links only for offered formats", () => {
    assert.equal(parseTrainingParam("office-team"), "office-team");
    assert.equal(parseTrainingParam("home-onsite"), undefined);
    assert.equal(parseTrainingParam("nonsense"), undefined);
  });

  it("treats a group application as an individual commercial lead", () => {
    assert.equal(
      inferApplicationKind({ trainingPreference: "group-online" }),
      "commercial-individual"
    );
    assert.equal(
      inferApplicationKind({ trainingPreference: "office-team" }),
      "team-custom"
    );
  });

  it("validates group size and platform on the API schema", () => {
    const base = {
      fullName: "Test Learner",
      whatsapp: "03001234567",
      courseSlug: "ai-productivity",
      trainingPreference: "group-online",
    };
    assert.equal(
      createAdmissionSchema.safeParse({ ...base, groupSize: "5", platformPreference: "google-meet" }).success,
      true
    );
    assert.equal(createAdmissionSchema.safeParse({ ...base, groupSize: 1 }).success, false);
    assert.equal(createAdmissionSchema.safeParse({ ...base, platformPreference: "skype" }).success, false);
  });
});
