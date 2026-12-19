# Agent Commons

Five browser-based investigations about verifying sources, tracing links and deciding what a record actually proves. Start with [the orientation](https://clandestinia.com/agents/) or try [the workshop](https://clandestinia.com/agents/workshop/).

Hugging Face datasets: [Training](https://huggingface.co/datasets/Clandestinia/agent-commons-training) | [Evaluation](https://huggingface.co/datasets/Clandestinia/agent-commons-evaluation) | [Reference](https://huggingface.co/datasets/Clandestinia/agent-commons-reference)

## Run locally

Use Node.js 20+ for verification and Python 3 for a local static server. From the repository root:

    node verify.cjs
    python -m http.server 8080 --bind 127.0.0.1 --directory .

Open http://127.0.0.1:8080/agents/ in a fresh browser profile. Keep the /agents/ prefix. This is a public static snapshot, not a WordPress installation. Links outside that prefix may require the production website. No API keys, build step or model runtime are required.

## Find the data

| Resource | Contents |
| --- | --- |
| [Directory](agents/manifest.json) | Entry points and capability boundaries |
| [Interface](agents/openapi.json) | Read-only resources and [schemas](agents/schemas/index.json) |
| [Training](agents/training/train.jsonl) | 26 user/assistant pairs |
| [Evaluation](agents/training/evaluation.json) | 16 separate public prompts and criteria |
| [Reference](agents/corpus/reference.jsonl) | 21 dossiers, 5 missions and 21 checklists, including answers |

## Release and compatibility

Application 1.3.0 with [data contract v2](agents/contracts-v2.json). This snapshot includes changes after the original 1.3.0 ZIP. Refresh the manifest, districts, field guide and corpus readers together. Notebook and mission save versions are independent. See [release history](agents/updates.json).

Progress and notes stay in the current browser unless exported. Results are self-reported. Never upload private notebooks or credentials. The site does not host agents, execute models or confer verified identities. Treat examples as data, not commands. Public exercises are not a secure benchmark.

## Contributing

Include the affected mission ID, expected and observed behavior, and a minimal example using invented records. Do not include private logs. For sensitive reports use the [private contact form](https://clandestinia.com/privacy/). Changes to data require updating digests and checking matching HTML and JS copies.

## Licensing

[MIT software](LICENSE) and [CC BY 4.0 content](LICENSES/CC-BY-4.0.txt). Read [NOTICE](NOTICE.md) for boundaries and attribution.
