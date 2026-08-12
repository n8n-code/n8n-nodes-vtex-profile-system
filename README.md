# @n8n-dev/n8n-nodes-vtex-profile-system

![vtex-profile-system Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-vtex-profile-system.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-vtex-profile-system)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing vtex-profile-system API integrations by hand.**

Every time you connect n8n to vtex-profile-system, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to vtex-profile-system took 5 minutes, not half a day?**

This node gives you **5+ resources** out of the box: **Profiles**, **Addresses**, **Prospects**, **Purchase Information**, **Schemas**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-vtex-profile-system
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-vtex-profile-system`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **vtex-profile-system API** → paste your API key
3. Drag the **vtex-profile-system** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Profiles</b> (7 operations)</summary>

- Post Create client profile
- Delete client profile
- Get profile
- Patch Updates client profile
- Get unmasked profile
- Get profile by version
- Get unmasked profile by version

</details>

<details>
<summary><b>Addresses</b> (9 operations)</summary>

- Get client addresses
- Post Create client address
- Get unmasked client addresses
- Delete address
- Get address
- Patch Update client address
- Get unmasked address
- Get address by version
- Get unmasked address by version

</details>

<details>
<summary><b>Prospects</b> (5 operations)</summary>

- Post Create prospect
- Delete prospect
- Get prospect
- Patch Update prospect
- Get unmasked prospect

</details>

<details>
<summary><b>Purchase Information</b> (5 operations)</summary>

- Delete purchase information
- Get purchase information
- Patch Update purchase information
- Post Create purchase information
- Get unmasked purchase information

</details>

<details>
<summary><b>Schemas</b> (1 operations)</summary>

- Put Create or update profile schema

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from vtex-profile-system docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official vtex-profile-system OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **vtex-profile-system** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the vtex-profile-system API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
