// What's new: one entry per notable update, newest first. Each entry is the single place to write an update:
//  - title/body: shown on whatsnew.html (and translated like the rest of the site, so write them with tk())
//  - banner: optional one-line note for the banner at the top of the site, shown until opened or dismissed
//  - tags: names used by WN.tag('name') to put a small "New" label on the feature itself, for TAG_DAYS after `date`
// Seen state is per person, per device (localStorage); nothing breaks if storage is unavailable.
(function(){
var TAG_DAYS=14,KEY='apl-wn-seen',TKEY='apl-wn-tags';
var E=window.WHATSNEW=[
 {id:'2026-12-27-gm-name-picture',date:'2026-12-27',tags:[],
  title:tk('GMs can rename the campaign'),
  banner:tk('GMs can now rename the campaign and change its picture.'),
  body:tk('Not only the owner: the campaign’s GM now has Settings too, where they can rename it, add or change its picture and set the next session. Invites, house rules and choosing the GM stay with the owner.')},
 {id:'2026-12-26-copy-house-rules',date:'2026-12-26',tags:[],
  title:tk('Copy house rules between campaigns'),
  banner:tk('New: copy your house rules from one campaign to another.'),
  body:tk('Starting a new campaign with the same house rules? In its Settings, under House rules, pick one of your other campaigns and choose Copy. Its rules, weapons and equipment are added (ones you already have by the same name are skipped), and you can change each campaign’s copy without affecting the other.')},
 {id:'2026-12-05-errata',date:'2026-12-05',tags:[],
  title:tk('Core Rulebook errata 1.31'),
  banner:tk('Rules updated to the official errata (version 1.31).'),
  body:tk('The Adventurer can now raise Agility (not Intuition) to 3+, and the Hunter is capped at 2+ in Agility instead of Athletics; characters created before this keep their skill limits. Like a Rock is now a tier 4 Guardian knack, and a handful of knacks, weapons, gear and the strain rule match the errata wording. Thanks to a Portuguese-speaking player for applying it, along with more Portuguese fixes.')},
 {id:'2026-11-28-portuguese',date:'2026-11-28',tags:[],
  title:tk('Better Portuguese, and the dynamite range'),
  banner:tk('Improved Portuguese translation, plus a fix to the stick of dynamite’s range.'),
  body:tk('A Portuguese-speaking player reworked the Portuguese translation’s game terms to read more naturally, and distances in Portuguese now show in meters. The stick of dynamite also now lists its 45 ft throwing range from the Core Rulebook instead of just “Thrown”, in every language.')},
 {id:'2026-11-28-kingsport-mysteries',date:'2026-11-28',tags:[],
  title:tk('Kingsport Mysteries'),
  banner:tk('New: Kingsport Mysteries’ three adventures and their enemies and allies for GMs.'),
  body:tk('Tick Kingsport Mysteries under Books we own in the GM tab to get its three adventures (Safe Harbor, Leap of Faith and Dreams of Shrouded Silk) and 15 new profiles, from the cursed werewolf boys and the Witches of Boons and Blights to the Priest of the Empty Sky. Each adventure also uses profiles you already have, such as Lady, zoogs, nightgaunts and Hune-Mists.')},
 {id:'2026-11-27-kingsport',date:'2026-11-27',tags:[],
  title:tk('Dreams of Kingsport'),
  banner:tk('New: Dreams of Kingsport, with the Dreamer archetype, Dreamlands foes, favors, relics and adventures.'),
  body:tk('When the GM ticks Dreams of Kingsport under Books we own, players get the Dreamer archetype (choose which three skills can reach 3+), four weapons, sailing gear and boats, three tomes, four favors, six relics and the Litany of Dreams trauma. GMs get its 38 enemies and allies, from Kingsport townsfolk to gugs and shantaks, and 13 adventures, including the full Dream Manifest. Unique traumas from Songs of New Orleans now appear in the trauma picker too.')},
 {id:'2026-11-27-new-orleans',date:'2026-11-27',tags:[],
  title:tk('Songs of New Orleans'),
  banner:tk('New: Songs of New Orleans, with the Musician archetype, rituals, favors, gear, enemies and adventures.'),
  body:tk('When the GM ticks Songs of New Orleans under Books we own, players get the Musician archetype, seven weapons, musical instruments and other gear, three tomes, and lists for Voodoo rituals, relics and favors on their sheets. GMs get its 13 enemies and allies and seven adventures, from the full Krewe in Yellow to six short mysteries around the city.')},
 {id:'2026-11-25-arkham-mysteries',date:'2026-11-25',tags:[],
  title:tk('Arkham Mysteries'),
  banner:tk('New: Arkham Mysteries’ adventures, enemies and tome for GMs.'),
  body:tk('Tick Arkham Mysteries under Books we own in the GM tab to get its three adventures (The Ophidian’s Nightmare, One for the Road and The Thricefold Power), its 16 enemies with their dice pools and page numbers, and the Ars Magnum Oculus in the tomes list. People added by Start this adventure now keep the book’s note to you separately, so showing them to players doesn’t give anything away.')},
 {id:'2026-11-25-played',date:'2026-11-25',tags:[],
  title:tk('Adventures you’ve played'),
  banner:tk('New: keep your own list of the adventures you’ve played, in any campaign or none.'),
  body:tk('Choose Adventures you’ve played in the menu under your icon to mark the published adventures you’ve played or run as GM, whether or not they were in a campaign here. Only you see the list. In a campaign’s Journal, Add to your list puts an adventure on it in one tap.')},
 {id:'2026-11-25-thompson',date:'2026-11-25',tags:[],
  title:tk('The Thompson Files, and published adventures'),
  banner:tk('New: The Thompson Files’ creatures and adventures for GMs, plus a Books we own setting.'),
  body:tk('GMs can now add all 51 creatures from The Thompson Files, with their dice pools, abilities and page numbers. A new Adventures section in the GM tab lists the published adventures from the books your group owns: a short summary, scenes to tick off, and a Start this adventure button that sets everything up, hidden until you show it. Players see which adventures you’ve played in the Journal.')},
 {id:'2026-11-15-fight',date:'2026-11-15',tags:['encounter'],
  title:tk('Run the whole fight from the Encounter tab'),
  banner:tk('New: spend dice, take damage, mark ammo and add injuries right on the Encounter tab.'),
  body:tk('On the Encounter tab, your investigators now have the fight controls: spend and refill dice, take damage, heal, strain, horror and insight, ammo and reloads, and adding injuries and traumas, next to their skill ratings. Your own investigators come first, and a GM who can edit every investigator gets the controls for all of them.')},
 {id:'2026-11-14-negative',date:'2026-11-14',tags:[],
  title:tk('Track the negative side of personality'),
  body:tk('The negative side of a personality trait only applies when a trauma triggers it. Under the trait on the sheet, mark when it’s triggered and how long it lasts; a new session clears it. The printable sheet has a Triggered box.')},
 {id:'2026-11-12-enctab',date:'2026-11-12',tags:['encounter'],
  title:tk('Encounter tab'),
  banner:tk('New: an Encounter tab puts the investigators and the enemies in one place during a fight.'),
  body:tk('Next to Party, the Encounter tab shows every investigator (dice, horror and injuries) beside the enemies the GM is showing, under the scene and turn tracker. Tap an investigator to open their sheet. Enemies that are dead or out drop off but stay in the Journal.')},
 {id:'2026-11-12-adventure',date:'2026-11-12',tags:['jfilter'],
  title:tk('Journal by adventure and session'),
  banner:tk('New: the GM can name the current adventure, and the Journal can show just this adventure or this session.'),
  body:tk('In the GM tab, name the current adventure next to the scene. Clues you reveal, enemies you show and people the party meets are then filed under that adventure and the session, and the top of the Journal lets everyone switch between This session, This adventure and Everything.')},
 {id:'2026-11-12-tomes',date:'2026-11-12',tags:['tomes'],
  title:tk('Tomes from the book, and the adventure’s creatures'),
  banner:tk('New: add the Core Rulebook’s tomes to a sheet, with their spells in short.'),
  body:tk('In Tomes, relics & debts, pick any of the Core Rulebook’s tomes to see its rarity, knowledge bonus and spells in short, and mark when the investigator can read it. Tomes appear on the printable sheet too. GMs also get the creatures from the book’s adventure in the enemy list.')},
 {id:'2026-11-12-recap',date:'2026-11-12',tags:[],
  title:tk('Longer session summaries'),
  body:tk('The GM’s summary for each session can now run to 10,000 characters, so there’s room for the whole story, not just the highlights.')},
 {id:'2026-11-08-shopping',date:'2026-11-08',tags:['plan'],
  title:tk('Shopping list and Undo'),
  banner:tk('New: plan purchases with a shopping list, and undo any purchase.'),
  body:tk('Tap Plan next to Buy on the equipment, kit, weapon and knack pickers (or Plan purchases… in the XP section) to collect what you want and see the total in money and XP, and what you’d have left, before spending anything. Buy all buys the lot. After any purchase, a bar at the bottom offers Undo for a few seconds.')},
 {id:'2026-10-24-enemies',date:'2026-10-24',tags:[],
  title:tk('Custom enemies, pictures and groups'),
  body:tk('GMs can add their own enemies with a name, type, notes and a picture, give pictures to the people the party meets, and let one enemy card stand for a group with Encountered and Defeated counters. Enemies marked dead stay in the Journal.')},
 {id:'2026-10-24-finish',date:'2026-10-24',tags:[],
  title:tk('Finish a campaign, and GM tools for the owner'),
  body:tk('When the story is over, the owner or GM can mark the campaign complete from the bottom of the Journal: it becomes a read-only record under Completed on your campaigns page. In Settings, owners can also turn on the GM tools for themselves and let the GM edit every investigator.')},
 {id:'2026-10-21-bring',date:'2026-10-21',tags:[],
  title:tk('Bring an investigator to a new campaign'),
  body:tk('On the New investigator tab, copy an investigator you play in another campaign, with their skills, knacks, XP, gear, injuries and portrait. Recent now keeps 100 entries, and Full history shows everything an investigator has done, session by session.')},
 {id:'2026-10-19-multiclass',date:'2026-10-19',tags:[],
  title:tk('Multiclassing and unique injuries'),
  body:tk('Once an investigator has spent 125 XP, the XP section offers multiclassing: +1 dice pool maximum and a second archetype or more knacks. The injury pickers now include the book’s unique injuries: Burned, Choking and Sickened.')}
];
function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
var latest=function(){for(var i=0;i<E.length;i++)if(E[i].banner)return E[i];return null;};
// A returning visitor has something of ours saved in this browser already (language, sign-in, a remembered sheet…).
var returning=function(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k!==KEY&&k!==TKEY&&/^(apl|firebase|arkham)/i.test(k))return true;}}catch(e){}return false;};
var tagsSeen=function(){try{return JSON.parse(get(TKEY)||'[]');}catch(e){return [];}};
var WN=window.WN={
 entries:E,
 // Opening the page counts as having seen every update.
 markSeen:function(){var l=latest();if(l)set(KEY,l.id);},
 unseen:function(){var l=latest();if(!l)return null;
  // Someone visiting for the first time has nothing to catch up on: start them at the latest update.
  if(get(KEY)===null&&!returning()){set(KEY,l.id);return null;}
  return get(KEY)!==l.id?l:null;},
 // The banner goes into el (a spot outside anything that redraws). Shown until opened or dismissed.
 mount:function(el){if(!el)return;var l=WN.unseen();if(!l){el.hidden=true;return;}
  el.className='wnbar';el.hidden=false;el.setAttribute('role','status');
  el.innerHTML='<span class="wnpill">'+t('New')+'</span><span class="wntext">'+esc(t(l.banner))+'</span><a href="whatsnew.html">'+t('See what’s new')+'</a><button type="button" class="wnx" aria-label="'+t('Dismiss')+'">×</button>';
  el.querySelector('.wnx').onclick=function(){set(KEY,l.id);el.hidden=true;};
  el.querySelector('a').onclick=function(){set(KEY,l.id);};},
 // A small "New" label for a feature, for TAG_DAYS after its update, until the person uses that feature.
 tag:function(name){var now=Date.now();for(var i=0;i<E.length;i++){var e=E[i];
   if(e.tags&&e.tags.indexOf(name)>=0&&now-Date.parse(e.date+'T12:00:00')<TAG_DAYS*864e5&&tagsSeen().indexOf(name)<0)return ' <span class="newtag" data-newtag="'+name+'">'+t('New')+'</span>';}
  return '';}
};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
// Using a tagged feature (tapping the control the label sits in) retires its label.
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('button,a,label,summary');var tg=c&&c.querySelector&&c.querySelector('[data-newtag]');
 if(!tg&&c){var nx=c.nextElementSibling;if(nx&&nx.hasAttribute&&nx.hasAttribute('data-newtag'))tg=nx;}
 if(!tg&&c&&c.parentElement){var nx2=c.parentElement.nextElementSibling;if(nx2&&nx2.hasAttribute&&nx2.hasAttribute('data-newtag'))tg=nx2;}
 if(!tg&&e.target.closest)tg=e.target.closest('[data-newtag]');if(!tg)return;var n=tg.getAttribute('data-newtag'),s=tagsSeen();if(s.indexOf(n)<0){s.push(n);set(TKEY,JSON.stringify(s));}
 setTimeout(function(){var all=document.querySelectorAll('[data-newtag="'+n+'"]');for(var i=0;i<all.length;i++)all[i].remove();},0);},true);
})();
