// Adds new videos from the approved channels in channels.json to site/videos.json.
// Every video must play inside other sites and have no age restriction.
// For ages 2 to 10 YouTube must also mark it "made for kids".
import {readFile,writeFile} from 'node:fs/promises';
const KEY=process.env.YOUTUBE_API_KEY, API=process.env.YT_API||'https://www.googleapis.com/youtube/v3/';
const FILE=new URL('../site/videos.json',import.meta.url);
if(!KEY){console.log('No YOUTUBE_API_KEY, so the starter videos stay as they are.');process.exit(0)}
const get=async(path,q)=>{const r=await fetch(API+path+'?'+new URLSearchParams({...q,key:KEY}));if(!r.ok)throw new Error(`YouTube answered ${r.status} for ${path}`);return r.json()};
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const TOPIC=[['trucks',/truck|excavator|digger|tractor|train|vehicle|garbage/i],['animals',/animal|dinosaur|zoo|shark|\bcats?\b|\bdogs?\b|\bpets?\b/i],['space',/space|planet|moon|rocket|astronaut/i],['numbers',/count|number|\bmath/i],['letters',/\babcs?\b|alphabet|phonics|letter/i],['art',/\bdraw|paint|craft/i],['songs',/song|rhyme|sing\b|lullaby/i],['moving',/danc|yoga|exercise|wiggle/i],['science',/science|experiment/i]];
const secs=d=>{const m=d.match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)||[];return(+m[1]||0)*86400+(+m[2]||0)*3600+(+m[3]||0)*60+(+m[4]||0)};
const seed=JSON.parse(await readFile(FILE)),channels=JSON.parse(await readFile(new URL('../channels.json',import.meta.url)));
const want=new Map(seed.map(v=>[v[0],{seed:v}]));
for(const c of channels){try{
  const ch=(await get('channels',{part:'snippet,contentDetails,statistics',forHandle:c.handle})).items?.[0];
  // A look-alike channel fails on its name or its size.
  if(!ch||!norm(ch.snippet.title).includes(norm(c.name).slice(0,6))||+ch.statistics.subscriberCount<100000){console.warn(`Skipped ${c.name}: ${c.handle} is not the channel expected.`);continue}
  let pageToken,n=0;for(let p=0;p<3;p++){const r=await get('playlistItems',{part:'contentDetails',playlistId:ch.contentDetails.relatedPlaylists.uploads,maxResults:50,...(pageToken?{pageToken}:{})});
    for(const i of r.items){const id=i.contentDetails.videoId;if(!want.has(id)){want.set(id,{c,channelId:ch.id});n++}}pageToken=r.nextPageToken;if(!pageToken)break}
  console.log(`${c.name}: ${n} to check`)}catch(e){console.warn(`Skipped ${c.name}: ${e.message}`)}}
const ids=[...want.keys()],out=[];
for(let i=0;i<ids.length;i+=50){const r=await get('videos',{part:'snippet,status,contentDetails',id:ids.slice(i,i+50).join(',')});
  for(const v of r.items){const w=want.get(v.id),ages=w.seed?w.seed[3]:w.c.ages,t=v.snippet.title;
    if(!v.status.embeddable||v.status.privacyStatus!=='public'||v.contentDetails.contentRating?.ytRating)continue;
    if(ages!=='d'&&v.status.madeForKids!==true)continue;
    if(w.seed){if(norm(v.snippet.channelTitle).includes(norm(w.seed[2]).slice(0,6)))out.push(w.seed);continue}
    if(v.snippet.channelId!==w.channelId||v.snippet.liveBroadcastContent!=='none'||secs(v.contentDetails.duration)<75)continue;
    if(w.c.only&&!new RegExp(w.c.only,'i').test(t))continue;
    const title=t.split(/ [|｜] /)[0].trim().slice(0,80);
    out.push([v.id,title,w.c.name,ages,(TOPIC.find(x=>x[1].test(title))||[w.c.topic])[0]])}}
if(out.length<10)throw new Error('Too few videos passed the checks, so the old list was kept.');
await writeFile(FILE,'[\n'+out.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n');
console.log(`${out.length} videos ready.`);
