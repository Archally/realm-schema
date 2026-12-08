import type { SchemaVersionReport } from './schema-version.mjs';

export function realmSchemaRelease(metamodel: unknown): string | undefined;
export function realmVersionReport(root: unknown, release?: string): SchemaVersionReport;
