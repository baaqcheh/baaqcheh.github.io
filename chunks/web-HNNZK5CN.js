import {
  WebPlugin
} from "./chunk-ZUPXVDVO.js";
import "./chunk-5J3HIRIZ.js";

// node_modules/@capacitor/share/dist/esm/web.js
var ShareWeb = class extends WebPlugin {
  async canShare() {
    return typeof navigator > "u" || !navigator.share ? { value: !1 } : { value: !0 };
  }
  async share(options) {
    if (typeof navigator > "u" || !navigator.share)
      throw this.unavailable("Share API not available in this browser");
    return await navigator.share({
      title: options.title,
      text: options.text,
      url: options.url
    }), {};
  }
};
export {
  ShareWeb
};
