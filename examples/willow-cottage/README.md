# Example - Willow Cottage

**Willow Cottage** is a fictional English hillside smallholding modeled in Realm Schema (**268 entities**, **24 YAML files**, declaring schema target **2.4.4**).

It exercises every part of the format that is easy to get wrong: a sloping irregular hexagonal parcel (6.4 m vertical drop from lane to stream), a two-storey stone cottage with a rear lean-to and raked wall tops, a separate barn, a derived construction layer with material classes, full heating/water/electrical/network routing, 15 rooms, gardens and orchard trees with care schedules, four neighbours, and planned estate changes.

## What is in this folder

| Path | Contents |
| --- | --- |
| [`.realm/v2.3/`](./.realm/v2.3/) | Source YAML model across Topology (semantic + construction), Infrastructure, Nature, Operations, Context, Estate Changes, Risks, and Events. |
| [`.specs/property.md`](./.specs/property.md) | Deterministic Markdown property summary rendered from the model. |
| [`.specs/garden-care.md`](./.specs/garden-care.md) | Deterministic 12-month garden and orchard care calendar rendered from the model. |
| [`images/`](./images/) | Ten SVG illustrations (site plan, cottage floors, four house-system schematics, and three floor-system overlays) with an [image index](./images/README.md). |

## Validate, check, and render

From the repository root (after `npm install`):

```bash
npm run validate:examples   # 5-layer structural, referential, geometric, cross-layer, and semantic checks
npm run check:examples      # model-quality rules
npm run model:example       # build the entity/relation graph with stats
npm run render:check        # verify .specs/ matches the current model
```

See also: [All examples](../README.md) · [Modeling guide](../../docs/modeling-guide.md) · [File conventions](../../docs/file-conventions.md).
