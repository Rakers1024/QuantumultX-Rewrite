// Rakers · Quantumult X · iOS YouTube
// Only descend through known message fields. Unknown bytes stay opaque.
(function () {
  "use strict";
  const routes = {
    get_watch: {1:"watch"}, watch:{2:"player"},
    browse:{9:"page",10:"more"}, next:{7:"related",8:"more"}, search:{4:"sections"},
    page:{49399797:"list",58173949:"columns"}, columns:{1:"tabs"},
    tabs:{58174010:"tab"}, tab:{4:"sections"},
    related:{51779735:"column"}, column:{1:"sections",8:"sections"},
    sections:{49399797:"list"}, more:{49399797:"list",51779776:"secondary"},
    list:{1:"row"}, secondary:{1:"aside"}, row:{50195462:"group"},
    aside:{50195462:"group"}, group:{1:"card"}
  };
  let budget = 24000;
  function requireValid(ok) { if (!ok) throw Error(); }
  function fields(bytes) {
    const result = [];
    let pos = 0;
    function integer(skip) {
      let n = 0;
      for (let i = 0; i < (skip ? 10 : 5); ++i) {
        requireValid(pos < bytes.length);
        const b = bytes[pos++];
        if (i === 9) requireValid(b <= 1);
        if (!skip) n += (b & 127) * Math.pow(128,i);
        if (b < 128) {
          requireValid(i === 0 || b !== 0);
          return n;
        }
      }
      throw Error();
    }
    while (pos < bytes.length) {
      requireValid(--budget >= 0);
      const start = pos, tag = integer(false), id = Math.floor(tag/8), wire = tag%8;
      requireValid(id > 0 && id <= 536870911);
      const keyEnd = pos;
      let data;
      if (wire === 2) {
        const size = integer(false);
        requireValid(size <= bytes.length-pos);
        data = bytes.subarray(pos,pos+size);
        pos += size;
      } else if (wire === 0) integer(true);
      else if (wire === 1 || wire === 5) pos += wire === 1 ? 8 : 4;
      else throw Error();
      requireValid(pos <= bytes.length);
      result.push({id,wire,data,key:bytes.subarray(start,keyEnd),raw:bytes.subarray(start,pos)});
    }
    return result;
  }
  function lengthBytes(n) {
    const out = [];
    while (n >= 128) { out.push(128 + n%128); n = Math.floor(n/128); }
    return out.concat(n);
  }
  function visit(bytes,kind) {
    const items = fields(bytes);
    if (kind === "player") {
      for (const id of [2,4,11]) {
        const group = items.filter(f => f.id === id);
        if (group.length !== 1 || !group[0].data) return bytes;
        if (id === 2 && fields(group[0].data).some(f => f.id === 1 && f.wire !== 0)) return bytes;
      }
    }
    if (["row","aside","card"].includes(kind) && items.length === 1) {
      const f = items[0];
      if (f.data && f.data.length && (f.id === 424701016 ||
          f.id === (kind === "row" ? 55514441 : 73920376))) return null;
    }
    const parts = [];
    let changed = false;
    for (const f of items) {
      if (kind === "player" && (f.id === 7 || f.id === 68)) {
        requireValid(f.wire === 2);
        changed = true;
        continue;
      }
      const child = (routes[kind] || {})[f.id];
      if (!child) { parts.push(f.raw); continue; }
      requireValid(f.wire === 2);
      const next = visit(f.data,child);
      if (next === f.data) parts.push(f.raw);
      else {
        changed = true;
        if (next !== null) parts.push(f.key,lengthBytes(next.length),next);
      }
    }
    if (!changed) return bytes;
    const output = new Uint8Array(parts.reduce((n,p) => n+p.length,0));
    let offset = 0;
    for (const p of parts) { output.set(p,offset); offset += p.length; }
    return output;
  }
  function rewrite() {
    const match = /^https:\/\/youtubei(?:-att)?\.googleapis\.com\/youtubei\/v1\/(player|get_watch|browse|search|next)\/?(?:\?[^#]*)?$/.exec($request.url);
    if (!match) return {};
    const h = $response.headers || {};
    const type = String(h["Content-Type"] || h["content-type"] || "").split(";")[0].trim();
    if (type && !/^application\/(?:x-protobuf|protobuf|octet-stream|vnd\.youtube\.[\w.+-]+)$/i.test(type)) return {};
    const b = $response.bodyBytes;
    if (!b || !b.byteLength || b.byteLength > 4194304) return {};
    const bytes = ArrayBuffer.isView(b) ? new Uint8Array(b.buffer,b.byteOffset,b.byteLength) : new Uint8Array(b);
    const result = visit(bytes,match[1]);
    return result === bytes ? {} : {bodyBytes:result.buffer};
  }
  let out = {};
  try { out = rewrite(); } catch (_) {}
  $done(out);
})();
