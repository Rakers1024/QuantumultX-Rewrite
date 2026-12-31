// Rakers · run from repository root with node Tests/native.cjs
const vm=require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict');
let count=0;
const scripts=['youtube','feed'].map(name=>{
  const src=fs.readFileSync('Scripts/'+name+'.js','utf8');
  assert.doesNotMatch(src,/\$(?:task|prefs|notify|httpClient|persistentStore|environment)|\b(?:fetch|eval|Function|import|require|console|WebSocket|XMLHttpRequest|setTimeout)\b/);
  return new vm.Script(src);
});
function test(url,input,expected,type='application/x-protobuf'){
  let out, calls=0;
  const binary=typeof input!=='string';
  const response=binary?{bodyBytes:Uint8Array.from(input),headers:{'content-type':type}}:{body:input};
  const env={$request:{url:'https://'+url},$response:response,$done:r=>{out=r;calls++}};
  scripts[binary?0:1].runInNewContext(env,{timeout:500,contextCodeGeneration:{strings:false,wasm:false}});
  assert.equal(calls,1);
  count++;
  if(expected===undefined) return assert.deepEqual(Object.keys(out),[]);
  assert.deepEqual(Object.keys(out),[binary?'bodyBytes':'body']);
  assert.deepEqual(binary?Array.from(new Uint8Array(out.bodyBytes)):out.body,expected);
  test(url,expected);
}
function v(n){return n<128?[n]:[128+n%128,...v(Math.floor(n/128))]}
function f(id,...parts){const data=parts.flat();return [...v(id*8+2),...v(data.length),...data]}
const nest=(ids,data)=>ids.reduceRight((p,i)=>f(i,p),data);
const base=[...f(2,8,0),...f(4,8,1),...f(11,10,1,65),...f(302,...Array(120).fill(8)),24,1,45,1,2,3,4];
const ads=[...f(7,8,1),...f(68,8,1)], player=base.concat(ads);
for(const host of ['youtubei','youtubei-att']){
  const url=host+'.googleapis.com/youtubei/v1/';
  test(url+'player?key=fixture',player,base);
  test(url+'get_watch',nest([1,2],player),nest([1,2],base));
  test(url+'player',ads);
  test(url+'player',player,undefined,'text/html');
  for(const bad of [[0],[8,128],[10,127],[14],[56,1],[255,255,255,255,255,1]]) test(url+'player',player.concat(bad));
  for(const [path,ids] of [['browse',[9,49399797]],['search',[4,49399797]],['next',[7,51779735,1,49399797]]]){
    const normal=f(1,f(123,8,1));
    for(const id of [424701016,55514441]){
      test(url+path,nest(ids,[...f(1,f(id,8,1)),...normal]),nest(ids,normal));
      test(url+path,nest(ids,f(1,f(id,8,1),f(22,8,2))));
    }
    test(url+path,nest(ids.concat(1,50195462),[...normal,...f(1,f(73920376,8,1))]),nest(ids.concat(1,50195462),normal));
  }
}
test('youtubei.googleapis.com.evil/youtubei/v1/player',player);
test('youtubei.googleapis.com/youtubei/v1/player',player.concat(Array(24000).fill([8,0]).flat()));
const ig='i.instagram.com/api/v1/feed/timeline/';
const normal='{"id":9223372036854775807,"caption":"hi \\"],","ok":true}';
const before='{"feed_items":['+normal+',{"media_or_ad":{"injected":{"ad_id":"981"}}}],"more":true}';
const after='{"feed_items":['+normal+'],"more":true}';
test(ig,before,after);
test(ig,before+'\r\n'+before+'\n',after+'\r\n'+after+'\n');
test(ig,before+'\nbad');
test(ig,before.replace('981','0'));
test(ig,before.replace('{','{"feed_items":[],'));
test(ig,before.replace('feed_items','unrelated'));
test(ig,before+' '.repeat(2097152));
test(ig+'foo',before);
for(const host of ['api.x.com','api.twitter.com']){
  const url=host+'/graphql/a_B-1/HomeLatestTimelineQuery';
  const data=extra=>'{"data":{"home":{"home_timeline_urt":{"instructions":[{"type":"TimelineAddEntries","entries":['+normal+extra+',{"entryId":"cursor-bottom"}]}]}}}}';
  test(url,data(',{"entryId":"promoted-tweet-7"},{"content":{"itemContent":{"promotedMetadata":{"id":7}}}}'),data(''));
  test(url.replace('HomeLatestTimelineQuery','UserTweets'),data(',{"entryId":"promoted-tweet-7"}'));
}
for(const host of ['api16-normal-c-alisg.tiktokv.com','api16-normal-c-useast1a.tiktokv.com','api5-core-c-lq.amemv.com','api5-normal-c-lq.amemv.com','api3-normal-c-hl.amemv.com']){
  const url=host+'/aweme/v2/feed/?foo=bar';
  const data='{"aweme_list":[{"is_ads":1},'+normal+',{"is_ads":true},{"is_ads":"false"}]}';
  test(url,data,'{"aweme_list":['+normal+',{"is_ads":"false"}]}');
  test(url,data.replace('{','{"status_code":9,'));
  test(url,'binary');
  test(url.replace('/feed/','/post/'),data);
}
console.log(count,'checks passed');
