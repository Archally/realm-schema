import fs from "node:fs";
import path from "node:path";

import { readSchemaVersion, setSchemaVersion } from "../rewrite.mjs";

const SOURCE_SCHEMA_VERSION = "2.4.3";
const TARGET_SCHEMA_VERSION = "2.4.4";

// Move only the declaration. Material classes remain opt-in on each record.
function plan(modelDir) {
  const changes = [];
  const warnings = [];

  const realmYaml = path.join(modelDir, "realm.yaml");
  if (!fs.existsSync(realmYaml)) {
    warnings.push("No realm.yaml - the declared schema version cannot be updated.");
  } else {
    const text = fs.readFileSync(realmYaml, "utf8");
    const declared = readSchemaVersion(text);
    if (declared === SOURCE_SCHEMA_VERSION) {
      changes.push({
        type: "edit-yaml",
        path: "realm.yaml",
        detail: `schemaVersion -> "${TARGET_SCHEMA_VERSION}"`,
        referenceHits: 1,
        textHits: 0,
      });
    } else if (declared !== TARGET_SCHEMA_VERSION) {
      warnings.push(
        `realm.yaml declares ${declared ?? "no full version"}; only ${SOURCE_SCHEMA_VERSION} moves to ${TARGET_SCHEMA_VERSION}, so it is left as written.`,
      );
    }
  }

  return {
    sourceVersion: update.sourceVersion,
    targetVersion: update.targetVersion,
    description: update.description,
    changes,
    warnings,
  };
}

function apply(modelDir) {
  const planned = plan(modelDir);
  const errors = [];

  const realmYaml = path.join(modelDir, "realm.yaml");
  if (!fs.existsSync(realmYaml)) {
    errors.push(`realm.yaml not found in ${modelDir}`);
  } else if (planned.changes.length > 0) {
    const { text, changed } = setSchemaVersion(
      fs.readFileSync(realmYaml, "utf8"),
      TARGET_SCHEMA_VERSION,
      SOURCE_SCHEMA_VERSION,
    );
    if (changed) {
      fs.writeFileSync(realmYaml, text, "utf8");
    }
  }

  return { ...planned, applied: errors.length === 0, errors };
}

export const update = {
  sourceVersion: "2.4",
  targetVersion: "2.4",
  targetSchemaVersion: TARGET_SCHEMA_VERSION,
  description:
    "Additive only - optional material classes on construction elements and room walls. The hop only moves the declaration from 2.4.3 to 2.4.4.",
  plan,
  apply,
};
