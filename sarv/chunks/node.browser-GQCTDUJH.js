import {
  AnthropicError
} from "./chunk-OWBJS424.js";
import "./chunk-5J3HIRIZ.js";

// node_modules/@anthropic-ai/sdk/internal/node.browser.mjs
function unavailable(module) {
  return new Proxy({}, {
    get(_target, property) {
      if (typeof property != "symbol")
        throw new AnthropicError(`\`${module}.${property}\` is not available in this environment; it needs a Node.js-compatible runtime`);
    }
  });
}
var child_process = /* @__PURE__ */ unavailable("child_process"), crypto = /* @__PURE__ */ unavailable("crypto"), fs = /* @__PURE__ */ unavailable("fs"), os = /* @__PURE__ */ unavailable("os"), path = /* @__PURE__ */ unavailable("path"), stream = /* @__PURE__ */ unavailable("stream"), util = /* @__PURE__ */ unavailable("util");
export {
  child_process,
  crypto,
  fs,
  os,
  path,
  stream,
  util
};
