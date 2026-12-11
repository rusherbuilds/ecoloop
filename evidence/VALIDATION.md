# Validation of the extracted release

The product tests ran from a clean extraction of the delivery ZIP, with fresh database state.

## SQLite

Ran 32 tests in 13.102s. All passed.

## PostgreSQL

Ran 32 tests in 15.583s. All passed.

## Chromium

PASS browser: real WebGL, 2D, dashboard, carbon run, certificate, infeasible run, workflow, architecture, schema, H06, roles, ingestion, factory twin, mobile navigation and scoped sharing

## Original numerical replay

PASS 36 views 94 nodes 202 typed edges 82 contracts 35 validated wire messages; 4 model instances and 3 certificates.

## Environment

Linux, Python 3.12, local headless Chromium with WebGL. Windows launcher and Docker were inspected; neither was executed on its target runtime.

## Baseline trace

The component witness file contains 69 runtime-generated payload digests. The source architecture contains 82 business payload types and 93 supporting definitions. The runnable models and sample inputs are in the backend and demo directories.
