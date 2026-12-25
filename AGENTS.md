# PLC Programming Language

## Product
For changes to PLC Programming Language, start at `edu/ufl/cise/plcsp23/Scanner.java` and trace the affected behavior to its callers. Keep changes within this project's scope.

## Design
Preserve public inputs, outputs and failure behavior. Exercise a successful request and an invalid input with isolated fixtures.

## Security
Use synthetic inputs for tests. Keep credentials, private data and local settings out of code, logs and commits.

## Check your work
Use Node 22 and JDK 17+. Run `node --test repository-smoke.test.mjs` to parse the application entry point. This is a smoke check. Run the affected project tests and exercise the changed behavior separately. Report failures and untested paths.

## Review and delivery
A second agent reviews the change before merge. When a pull request is authorized, fix failed checks and address review comments until resolved. The owner decides whether to merge.

## Ask first
Get explicit approval before publishing, merging, changing access, deleting data, spending money or modifying production. Keep existing project restrictions in force.
