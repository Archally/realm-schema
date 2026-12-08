import { installedSchemaRelease, schemaVersionReport } from './schema-version.mjs';

export function realmSchemaRelease(metamodel) {
  return installedSchemaRelease(metamodel, () => true);
}

export function realmVersionReport(root, release) {
  return schemaVersionReport(root, release, {
    supportsLine: line => line === '2.4',
    root: 'realm.yaml',
    suite: 'Realm',
  });
}
