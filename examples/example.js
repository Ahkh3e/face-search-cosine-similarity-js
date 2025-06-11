import { identify } from "../src/index.js";

const result = identify(
  [
    0.9,
    0.1,
    0.0
  ],
  [
    {
      "id": "alice",
      "vector": [
        0.88,
        0.12,
        0.02
      ]
    },
    {
      "id": "bob",
      "vector": [
        0.1,
        0.95,
        0.1
      ]
    },
    {
      "id": "carol",
      "vector": [
        0.2,
        0.2,
        0.9
      ]
    }
  ],
  0.9,
  0.05,
);
console.log(result);
