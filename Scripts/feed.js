// Rakers · Quantumult X · preserve raw JSON values, including long IDs.
(function () {
  "use strict";
  function classify(url) {
    if (/^https:\/\/i\.instagram\.com\/api\/v1\/feed\/timeline\/?(?:\?[^#]*)?$/.test(url)) return "ig";
    if (/^https:\/\/api\.(?:x|twitter)\.com\/graphql\/[\w-]{1,128}\/Home(?:Latest)?Timeline(?:Query)?\/?(?:\?[^#]*)?$/.test(url)) return "x";
    if (/^https:\/\/(?:api16-normal-c-(?:alisg|useast1a)\.tiktokv\.com|api(?:5-core-c-lq|5-normal-c-lq|3-normal-c-hl)\.amemv\.com)\/aweme\/v[12]\/(?:follow\/)?feed\/?(?:\?[^#]*)?$/.test(url)) return "video";
  }
  function ad(app,item) {
    if (!item || typeof item !== "object") return false;
    if (app === "video") return item.is_ads === true || item.is_ads === 1;
    if (app === "ig") {
      const media = item.media_or_ad;
      if (!media) return false;
      const id = (media.injected && media.injected.ad_id) || media.ad_id;
      return (typeof id === "string" && /^[1-9][0-9]*$/.test(id)) ||
        (typeof id === "number" && Number.isFinite(id) && id > 0);
    }
    const c = item.content && item.content.itemContent;
    return (typeof item.entryId === "string" && /^promoted-tweet-/.test(item.entryId)) ||
      !!(c && c.promotedMetadata && typeof c.promotedMetadata === "object" &&
        !Array.isArray(c.promotedMetadata) && Object.keys(c.promotedMetadata).length);
  }
  let remaining = 180000;
  function filter(line,app) {
    if (!line.trim()) return line;
    const root = JSON.parse(line);
    if (!root || typeof root !== "object" || root.status === "fail" || root.errors) return line;
    const targets = new Set();
    if (app === "ig") targets.add(root.feed_items);
    if (app === "video" && (!root.status_code || root.status_code === 0)) targets.add(root.aweme_list);
    if (app === "x") {
      const home = root.data && root.data.home;
      const timeline = home && home.home_timeline_urt;
      if (!timeline || !Array.isArray(timeline.instructions)) return line;
      for (const step of timeline.instructions)
        if (step && step.type === "TimelineAddEntries") targets.add(step.entries);
    }
    if (!Array.from(targets).some(a => Array.isArray(a) && a.some(x => ad(app,x)))) return line;
    // Walk the validated text and retain the original slices. Reject duplicate keys.
    let pos = 0;
    const edits = [];
    function space() { while (pos < line.length && /\s/.test(line[pos])) pos++; }
    function quoted() {
      if (line[pos++] !== '"') throw Error();
      while (pos < line.length) {
        const ch = line[pos++];
        if (ch === '"') return;
        if (ch === "\\") pos++;
      }
      throw Error();
    }
    function walk(value,depth) {
      if (--remaining < 0 || depth > 64) throw Error();
      space();
      const ch = line[pos];
      if (ch === '"') return quoted();
      if (ch !== "[" && ch !== "{") {
        while (pos < line.length && !/[\s,\]}]/.test(line[pos])) pos++;
        return;
      }
      const begin = ++pos, arr = ch === "[", end = arr ? "]" : "}";
      const target = arr && targets.has(value), keep = [], seen = new Set();
      let index = 0;
      space();
      while (line[pos] !== end) {
        const start = pos;
        let key = index++;
        if (!arr) {
          quoted();
          key = JSON.parse(line.slice(start,pos));
          if (seen.has(key)) throw Error();
          seen.add(key);
          space();
          if (line[pos++] !== ":") throw Error();
        }
        walk(value[key],depth+1);
        if (target && !ad(app,value[key])) keep.push(line.slice(start,pos));
        space();
        if (line[pos] === end) break;
        if (line[pos++] !== ",") throw Error();
        space();
      }
      if (target && keep.length < index) edits.push([begin,pos,keep.join(",")]);
      pos++;
    }
    walk(root,0);
    let cursor = 0, result = "";
    for (const [start,end,text] of edits) {
      result += line.slice(cursor,start) + text;
      cursor = end;
    }
    return result + line.slice(cursor);
  }
  function rewrite() {
    const app = classify($request.url);
    if (!app) return {};
    const body = $response.body;
    if (typeof body !== "string" || body.length > 2097152 || !/^\s*\{/.test(body)) return {};
    let result;
    try { result = filter(body,app); }
    catch (error) {
      if (app !== "ig" || !(error instanceof SyntaxError)) return {};
      const lines = body.split("\n");
      if (lines.length > 128) return {};
      result = lines.map(line => filter(line,app)).join("\n");
    }
    return result === body ? {} : {body:result};
  }
  let out = {};
  try { out = rewrite(); } catch (_) {}
  $done(out);
})();
