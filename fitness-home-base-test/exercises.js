/* ---------- exercise library: id|name|muscle|equipment|drawing|other names ---------- */
const LIB=`bench|Bench press|Chest|bar|bench|flat bench barbell chest press bb
dbbench|Dumbbell bench press|Chest|db|bench|flat dumbbell press chest
incline|Incline dumbbell press|Chest|db|inc|upper chest
incbar|Incline bench press|Chest|bar|inc|incline barbell upper chest
decl|Decline bench press|Chest|bar|dec|lower chest
chestm|Machine chest press|Chest|stack|seatpress|seated chest press
fly|Cable fly|Chest|stack|fly|cable crossover flye
pec|Pec deck|Chest|stack|pecd|machine fly butterfly pec dec
dbfly|Dumbbell fly|Chest|db|dbfly|flye flat fly
pushup|Push-up|Chest|body|pushup|press up
dip|Dip|Chest|body|dip|chest dip tricep dip parallel bars
ohp|Shoulder press|Shoulders|bar|ohp|overhead press military press ohp standing press
dbohp|Dumbbell shoulder press|Shoulders|db|sohp|seated overhead press db
arnold|Arnold press|Shoulders|db|sohp|
mshp|Machine shoulder press|Shoulders|stack|sohp|seated overhead
lat|Lateral raise|Shoulders|db|latr|side raise side delt lat raise
clat|Cable lateral raise|Shoulders|stack|latr|side raise side delt
front|Front raise|Shoulders|db|front|front delt
rear|Dumbbell rear delts|Shoulders|db|rear|rear delt fly reverse fly bent over rear raise
mrear|Machine rear delts|Shoulders|stack|mrear|rear delt fly reverse pec deck reverse fly
crear|Cable rear delts|Shoulders|stack|crear|rear delt fly reverse fly crossover
face|Face pull|Shoulders|stack|face|rope pull rear delt
upr|Upright row|Shoulders|bar|upr|
pull|Pull-up|Back|body|pull|pullup wide grip
chin|Chin-up|Back|body|pull|chinup underhand pull up
pulld|Lat pulldown|Back|stack|pulld|pull down lats
row|Barbell row|Back|bar|row|bent over row bb
dbrow|Dumbbell row|Back|db|row|one arm row single arm
crow|Seated cable row|Back|stack|crow|low row
tbar|T-bar row|Back|bar|row|tbar landmine row
mrow|Machine row|Back|stack|crow|chest supported row hammer strength
spd|Straight-arm pulldown|Back|stack|spd|lat pushdown pullover
dl|Deadlift|Back|bar|dl|conventional deadlift dead lift
backx|Back extension|Lower back|body|backx|hyperextension
gm|Good morning|Lower back|bar|gm|
sman|Superman|Lower back|body|sman|
shrug|Barbell shrug|Traps|bar|shrug|trap raise
dbshr|Dumbbell shrug|Traps|db|shrug|trap raise
farm|Farmer's carry|Traps|db|walk|farmer walk grip loaded carry
curl|Barbell curl|Biceps|bar|curl|bicep curl ez bar bb
dbcurl|Dumbbell curl|Biceps|db|curl|bicep curl
hammer|Hammer curl|Biceps|db|curl|neutral grip
icurl|Incline curl|Biceps|db|icurl|seated incline dumbbell
preach|Preacher curl|Biceps|bar|preach|scott curl
ccurl|Cable curl|Biceps|stack|ccurl|bicep
conc|Concentration curl|Biceps|db|conc|seated single arm
push|Triceps pushdown|Triceps|stack|pushd|rope pushdown push down tricep extension
skull|Skull crusher|Triceps|bar|skull|lying tricep extension nose breaker
oext|Overhead extension|Triceps|stack|oext|tricep french press
dboext|Dumbbell overhead extension|Triceps|db|oext|tricep french press
kick|Triceps kickback|Triceps|db|kick|
cgb|Close-grip bench press|Triceps|bar|bench|narrow bench
bdip|Bench dip|Triceps|body|bdip|chair dip
wrist|Wrist curl|Forearms|db|wrist|
rcurl|Reverse curl|Forearms|bar|curl|overhand curl
deadh|Dead hang|Forearms|hold|hang|grip bar hang
squat|Back squat|Quads|bar|squat|barbell squat
fsq|Front squat|Quads|bar|fsq|
gob|Goblet squat|Quads|db|gob|dumbbell squat kettlebell
hack|Hack squat|Quads|stack|hack|machine squat
lp|Leg press|Quads|stack|lp|sled
lext|Leg extension|Quads|stack|lext|quad extension
lunge|Walking lunge|Quads|db|lunge|lunges split squat
bulg|Bulgarian split squat|Quads|db|bulg|rear foot elevated
step|Step-up|Quads|db|step|box step
wall|Wall sit|Quads|hold|wall|
rdl|Romanian deadlift|Hamstrings|bar|rdl|rdl stiff leg
dbrdl|Dumbbell Romanian deadlift|Hamstrings|db|rdl|rdl stiff leg
lcurl|Leg curl|Hamstrings|stack|lcurl|lying hamstring curl
scurl|Seated leg curl|Hamstrings|stack|scurl|hamstring curl
nord|Nordic curl|Hamstrings|body|nord|
hip|Hip thrust|Glutes|bar|hipt|barbell glute bridge
gbr|Glute bridge|Glutes|body|gbr|
gkick|Cable kickback|Glutes|stack|gkick|glute kickback donkey kick
abd|Hip abduction|Glutes|stack|abd|abductor outer thigh
swing|Kettlebell swing|Glutes|db|swing|kb swing
add|Hip adduction|Inner thighs|stack|abd|adductor inner thigh groin
sumo|Sumo squat|Inner thighs|db|sumo|plie wide stance
calf|Standing calf raise|Calves|stack|calf|calf raise
scalf|Seated calf raise|Calves|stack|scalf|soleus
tib|Tibialis raise|Calves|body|tib|shin raise
plank|Plank|Core|hold|plank|
splank|Side plank|Core|hold|splank|obliques
crunch|Cable crunch|Core|stack|ccr|abs kneeling
fcr|Crunch|Core|body|crunch|abs sit up situp
hang|Hanging leg raise|Core|body|hlr|abs knee raise
rtw|Russian twist|Core|body|rtw|obliques abs
abw|Ab wheel rollout|Core|body|abw|abs roller
mtn|Mountain climber|Core|body|mtn|abs
dbug|Dead bug|Core|body|dbug|abs
clean|Power clean|Full body|bar|clean|olympic lift
thr|Thruster|Full body|bar|ohp|squat to press
burp|Burpee|Full body|body|pushup|
run|Outdoor run|Cardio|cardio|run|running jog
tread|Treadmill|Cardio|cardio|tread|running jog indoor run
walk|Walk|Cardio|cardio|walk|walking hike
incw|Incline walk|Cardio|cardio|incw|treadmill 12 3 30
bike|Outdoor ride|Cardio|cardio|bike|cycling biking bicycle
spin|Stationary bike|Cardio|cardio|bike|cycling spin peloton indoor
swim|Swim|Cardio|cardio|swim|swimming laps pool
erg|Rowing machine|Cardio|cardio|crow|rower erg row
stair|Stair climber|Cardio|cardio|stair|stairmaster steps
ellip|Elliptical|Cardio|cardio|ellip|cross trainer
rope|Jump rope|Cardio|cardio|rope|skipping
sham|Hamstring stretch|Stretching|hold|sham|toe touch seated forward fold
squad|Quad stretch|Stretching|hold|squad|standing thigh
shipf|Hip flexor stretch|Stretching|hold|shipf|kneeling lunge couch stretch
scalfs|Calf stretch|Stretching|hold|wallc|wall
schest|Doorway chest stretch|Stretching|hold|wallp|pec
sshld|Cross-body shoulder stretch|Stretching|hold|front|arm across
stri|Overhead triceps stretch|Stretching|hold|oext|
child|Child's pose|Stretching|hold|child|yoga back
cobra|Cobra|Stretching|hold|cobra|yoga upward dog abs
ddog|Downward dog|Stretching|hold|ddog|yoga
cat|Cat-cow|Stretching|hold|cat|yoga spine mobility
pig|Figure-four glute stretch|Stretching|hold|fig4|pigeon hip piriformis
foam|Foam rolling|Stretching|hold|foam|roller massage mobility`.split('\n').map(l=>{const[id,name,muscle,eq,fig,al]=l.split('|');return{id,name,muscle,eq,fig,al}});
const CT={run:'Run',tread:'Run',walk:'Walk',incw:'Walk',bike:'Ride',spin:'Ride',swim:'Swim',erg:'Row'};

/* ---------- mini diagrams: a jointed figure, start position faint and end position solid ----------
   side view: hipX hipY torso upperArm foreArm thigh shin [thigh2 shin2 upperArm2 foreArm2 foot], degrees, 0 = right, 90 = down
   front view (starts with f): hipY upperArm foreArm thigh shin, mirrored */
const FG={};`bench:62 62 180 72 -90 10 90/62 62 180 -88 -90 10 90:bench
dbfly:62 62 180 -40 -30 10 90/62 62 180 -88 -90 10 90:bench
inc:58 70 -142 70 -90 0 90/58 70 -142 -80 -90 0 90:incb
dec:60 58 165 72 -90 10 60/60 58 165 -88 -90 10 60:decb
seatpress:36 66 -92 60 -10 0 90/36 66 -92 5 0 0 90:seat,pad
fly:46 54 -90 170 -170 92 90/46 54 -90 12 -5 92 90:c4,20
fig4:54 82 180 10 -40 -58 30 -100 -20/54 82 180 10 -40 -58 30 -100 -20:floor
pecd:42 66 -90 160 -90 0 90/42 66 -90 6 -84 0 90:seat
pushup:46 76 -6 195 62 172 172/46 68 -20 90 90 160 160:floor
dip:46 64 -80 170 45 85 160/48 50 -87 90 90 85 160:pbar
ohp:46 54 -90 60 -80 90 90/46 54 -90 -84 -90 90 90:
sohp:42 66 -90 50 -80 0 90/42 66 -90 -84 -90 0 90:seat
latr:f 54 82 84 88 90/f 54 6 0 88 90:
front:46 54 -90 88 88 90 90/46 54 -90 2 -4 90 90:
rear:36 52 -22 90 85 75 100/36 52 -22 -170 -160 75 100:
mrear:44 66 -84 4 0 0 90/44 66 -84 168 172 0 90:stool,pad
crear:44 54 -90 2 0 90 90/44 54 -90 172 178 90 90:c98,24
face:42 54 -92 0 0 90 90/42 54 -92 172 -20 90 90:c98,14
upr:f 54 100 100 88 90/f 54 -8 130 88 90:
pull:50 56 -90 -90 -90 95 140/48 43 -88 18 -122 95 140:hbar
pulld:42 66 -92 -68 -76 0 90/42 66 -98 70 -72 0 90:stool,c58,-12
row:36 52 -24 90 90 75 100/36 52 -24 -168 82 75 100:
crow:36 72 -78 8 4 -18 28/36 72 -96 128 -12 -8 14:rail,c98,46
spd:40 54 -78 -20 -20 90 90/40 54 -84 75 70 90 90:c84,-10
dl:38 66 -36 90 90 8 112/46 54 -90 88 88 90 90:floor
backx:50 56 60 60 -20 150 150/50 56 -28 70 -80 150 150:hyper
gm:46 54 -90 125 -60 90 90/34 54 -18 170 -10 76 98:Bs
sman:50 82 0 5 5 180 180/50 82 -12 -18 -18 192 194:floor
shrug:f 57 88 90 88 90/f 51 86 90 88 90:
walk:48 54 -88 92 88 65 84 112 124/48 54 -88 92 88 65 84 112 124:floor
curl:46 54 -90 90 88 90 90/46 54 -90 86 -58 90 90:
icurl:50 68 -122 92 90 0 90/50 68 -122 88 -50 0 90:incb2
preach:34 66 -78 38 38 0 90/34 66 -78 38 -72 0 90:stool,preach
ccurl:44 54 -90 88 75 90 90/44 54 -90 84 -50 90 90:c90,90
conc:36 66 -52 88 90 0 90/36 66 -52 88 -120 0 90:stool
pushd:44 54 -86 88 -35 90 90/44 54 -86 86 84 90 90:c66,-12
skull:62 62 180 -92 165 10 90/62 62 180 -92 -90 10 90:bench
oext:46 54 -90 -86 130 90 90/46 54 -90 -88 -90 90 90:
kick:36 52 -24 -172 85 75 100/36 52 -24 -172 178 75 100:
bdip:44 70 -88 -160 70 10 40/40 58 -88 100 92 16 34:benchL
wrist:36 66 -58 62 20 0 90/36 66 -58 62 -4 0 90:stool
hang:50 56 -90 -90 -90 92 100/50 56 -90 -90 -90 92 100:hbar
squat:46 54 -90 130 -50 90 90/34 71 -52 130 -40 -6 114:Bs,floor
fsq:46 54 -90 20 -150 90 90/36 71 -66 10 -150 -6 114:floor
gob:46 54 -90 70 -60 90 90/36 71 -64 60 -70 -6 114:floor
hack:56 52 -110 60 -100 78 78/44 66 -120 60 -100 -28 100:slope
lp:37 72 -146 60 20 -58 24/37 72 -146 60 20 -26 -20:lpseat,sled
lext:38 64 -96 80 40 0 88/38 64 -96 80 40 0 4:seat,shinpad
lunge:46 54 -90 90 90 90 90/46 66 -90 90 90 6 90 112 176:floor
bulg:42 54 -90 90 90 80 90 125 160/42 66 -84 90 90 2 92 118 188:floor,benchLL
step:40 62 -80 90 90 -10 92 96 96/52 40 -90 90 90 88 92 96 120:box
wall:26 66 -90 85 40 0 90/26 66 -90 85 40 0 90:wallL
rdl:46 54 -90 88 88 90 90/34 53 -14 90 90 76 98:floor
lcurl:46 60 180 130 60 0 0/46 60 180 130 60 0 -82:benchP
scurl:38 64 -100 80 40 0 6/38 64 -100 80 40 0 104:seat,shinpad
nord:40 68 -90 60 -60 90 180/52 73 -40 50 -60 142 180:floor
hipt:52 78 -152 30 10 -20 100/56 65 179 40 10 6 92:benchS,Bh
gbr:52 84 178 10 0 -48 74/54 70 160 24 14 -8 98:floor
gkick:42 54 -80 20 -10 88 90/42 54 -70 20 -10 88 90 158 165:c96,90
abd:f 62 60 120 82 88/f 62 60 120 32 84:stoolF
swing:36 58 -28 120 120 68 104/46 54 -92 4 2 90 90:floor
sumo:f 54 80 100 70 88/f 68 80 100 22 96:
calf:46 54 -90 90 90 90 90/46 47 -90 90 90 90 90 90 90 90 90 58:block
scalf:38 64 -88 60 0 2 90/38 60 -88 60 0 -8 90 -8 90 60 0 58:stool,kpad
tib:36 54 -88 90 90 80 80/36 54 -88 90 90 80 80 80 80 90 90 -45:wallL
plank:46 72 -8 90 0 170 170/46 72 -8 90 0 170 170:floor
splank:46 70 -22 90 90 158 158/46 70 -22 90 90 158 158 158 158 -90 -90:floor
ccr:36 68 -78 -30 -140 92 180/36 68 -10 40 -110 92 180:c78,-12,floor
crunch:54 84 180 -150 -20 -50 66/54 84 -146 -110 20 -50 66:floor
hlr:50 56 -90 -90 -90 90 92/50 56 -90 -90 -90 -4 4:hbar
rtw:42 78 -112 50 60 -34 34/42 78 -112 28 8 -34 34:floor
abw:38 68 -40 80 80 94 180/42 72 -6 40 30 104 180:floor,wheel
mtn:46 68 -18 90 90 162 162/46 68 -18 90 90 20 140 162 162:floor
dbug:54 82 180 -90 -90 -90 0/54 82 180 -150 -160 -90 0 -14 -10 -90 -90:floor
clean:38 66 -36 90 90 8 112/46 57 -88 18 -160 82 98:floor
run:48 52 -80 130 30 28 98 118 190 50 -40/48 52 -80 130 30 28 98 118 190 50 -40:floor
tread:46 48 -82 130 30 28 98 118 190 50 -40/46 48 -82 130 30 28 98 118 190 50 -40:mill
incw:46 50 -76 110 40 50 88 112 130 70 -10/46 50 -76 110 40 50 88 112 130 70 -10:millup
bike:36 44 -48 58 40 28 104 72 118/36 44 -48 58 40 28 104 72 118:bikep
swim:48 50 -4 -12 6 176 168 188 176 150 150/48 50 -4 -12 6 176 168 188 176 150 150:water
stair:44 46 -80 60 -10 14 92 92 100/44 46 -80 60 -10 14 92 92 100:stairs
ellip:46 48 -86 30 -20 60 96 112 100 110 40/46 48 -86 30 -20 60 96 112 100 110 40:ellp
rope:48 50 -90 110 20 86 96/48 46 -90 110 20 86 100:ropep
sham:32 80 -84 60 40 2 2/32 80 -24 14 12 2 2:floor
squad:46 54 -90 90 90 90 90/46 54 -90 140 100 90 90 98 -68:floor
shipf:44 68 -90 60 40 4 90 115 178/48 70 -96 60 40 -4 98 128 178:floor
wallc:40 56 -74 -10 -10 60 90 130 128/40 56 -74 -10 -10 60 90 130 128:wallR
wallp:56 54 -86 -10 -84 84 90 104 100/56 54 -86 -10 -84 84 90 104 100:wallR
child:34 78 -30 10 0 20 176/34 78 14 12 4 20 176:floor
cobra:42 84 0 100 0 180 180/42 84 -46 80 70 180 180:floor
ddog:46 74 -4 90 90 172 172/46 46 38 40 40 118 118:floor
cat:36 66 -2 90 90 92 180/36 66 -14 90 90 92 180:floor
foam:54 72 172 160 -150 -6 50/54 72 172 160 -150 -6 50:floor,roller`.split('\n').forEach(l=>{const i=l.indexOf(':'),j=l.lastIndexOf(':'),[a,b]=l.slice(i+1,j).split('/');FG[l.slice(0,i)]=[a,b,l.slice(j+1)]});
const seg=(x1,y1,x2,y2,w=3,c='var(--fg2)')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
const PR={floor:()=>seg(4,94,96,94,2),bench:()=>seg(22,70,68,70,5)+seg(30,72,30,93)+seg(62,72,62,93),incb:()=>seg(34,58,57,77,5)+seg(56,77,72,77,5)+seg(56,79,56,93),incb2:()=>seg(33,42,48,74,5)+seg(48,76,66,76,5)+seg(54,78,54,93),decb:()=>seg(24,72,64,63,5)+seg(34,72,34,93)+seg(60,66,60,93),
 seat:()=>seg(30,74,56,74,5)+seg(32,72,32,38,5)+seg(42,76,42,93),stool:()=>seg(28,74,54,74,5)+seg(41,76,41,93),stoolF:()=>seg(34,70,66,70,5)+seg(50,72,50,93),pad:()=>seg(70,30,70,60,4),pbar:()=>seg(30,55,74,55,4)+seg(70,56,70,94),hbar:()=>seg(22,0,78,0,4),rail:()=>seg(10,82,96,82,4)+seg(68,66,74,82,4),
 hyper:()=>seg(44,64,60,60,6)+seg(52,64,52,93)+seg(20,78,26,86,4),preach:()=>seg(48,58,66,72,5)+seg(60,70,60,93),benchL:()=>seg(14,62,38,62,5)+seg(20,64,20,93)+seg(4,94,96,94,2),benchLL:()=>seg(4,76,24,76,4)+seg(12,78,12,93),benchS:()=>seg(16,74,38,74,7)+seg(27,76,27,93)+seg(4,94,96,94,2),benchP:()=>seg(12,68,66,68,5)+seg(22,70,22,93)+seg(58,70,58,93),
 slope:()=>seg(26,24,52,78,4)+seg(52,94,80,86,4),lpseat:()=>seg(13,62,33,80,5)+seg(33,80,45,80,5),box:()=>`<rect x="46" y="80" width="34" height="14" rx="2" fill="var(--fg2)"/>`,block:()=>seg(38,94,66,94,5),wallL:()=>seg(17,4,17,94,4)+seg(17,94,96,94,2),wallR:()=>seg(83,0,83,94,4)+seg(4,94,83,94,2),
 mill:()=>seg(14,90,84,90,6)+seg(78,88,86,38,3)+seg(76,38,88,38,3),millup:()=>seg(10,94,84,78,6)+seg(78,78,86,34,3)+seg(74,34,88,34,3),stairs:()=>`<path d="M20 94v-6h22v-12h20v-12h20v30" fill="none" stroke="var(--fg2)" stroke-width="4"/>`,ellp:()=>seg(22,88,82,84,4)+seg(70,88,76,28,3),
 bikep:()=>`<g fill="none" stroke="var(--fg2)" stroke-width="3"><circle cx="24" cy="78" r="16"/><circle cx="78" cy="78" r="16"/><path d="M24 78L36 52L68 50L78 78M36 52L50 78L68 50M50 78H24M30 50h12"/></g>`,water:()=>`<path d="M2 62q8-7 16 0t16 0t16 0t16 0t16 0t16 0M2 76q8-7 16 0t16 0t16 0t16 0t16 0t16 0" fill="none" stroke="#6fb7ff" stroke-width="3"/>`,ropep:()=>`<path d="M56 46C100 100 0 110 40 46" fill="none" stroke="var(--fg2)" stroke-width="2"/>`+seg(4,98,96,98,2),roller:()=>`<circle cx="68" cy="82" r="8" fill="var(--fg2)"/>`};
const SEG={Chest:'to',Back:'to',Traps:'to','Lower back':'tl',Core:'tl',Shoulders:'sh',Biceps:'ua',Triceps:'ua',Forearms:'fa',Quads:'th',Hamstrings:'th','Inner thighs':'th',Legs:'th',Glutes:'hp',Calves:'sn'};
function body(p,m){const at=(a,d,l)=>[a[0]+l*Math.cos(d*Math.PI/180),a[1]+l*Math.sin(d*Math.PI/180)],h=m?SEG[m]:'',c=k=>h===k?'var(--red)':'var(--fg)';let o='';const L=(a,b,w,k)=>{o+=seg(...a.map(v=>v.toFixed(1)),...b.map(v=>v.toFixed(1)),w,c(k))};
  if(p[0]==='f'){const[hy,U,F,H,S]=p.slice(2).split(' ').map(Number),ty=hy-26;let hand;for(const s of[-1,1]){const fl=a=>s>0?a:180-a,S0=[50+s*9,ty+2],E=at(S0,fl(U),14),Ha=at(E,fl(F),14),H0=[50+s*5,hy],K=at(H0,fl(H),19),A=at(K,fl(S),19);L(H0,K,6,'th');L(K,A,5,'sn');L(S0,E,5,'ua');L(E,Ha,4.5,'fa');if(h==='hp')o+=`<circle cx="${H0[0]}" cy="${hy}" r="5" fill="var(--red)"/>`;if(h==='sh')o+=`<circle cx="${S0[0]}" cy="${S0[1]}" r="5" fill="var(--red)"/>`;hand=hand||[];hand.push(Ha)}
    o=`<path d="M41 ${ty}H59L56 ${hy}H44Z" fill="${c('to')}" stroke="${c('to')}" stroke-width="4"/>`+o+`<circle cx="50" cy="${ty-11}" r="6.5" fill="var(--fg)"/>`;return{o,hands:hand,front:1}}
  const[x,y,T,U,F,H,S,H2,S2,U2,F2,ft]=p.split(' ').map(Number),hip=[x,y],sh=at(hip,T,26),mid=at(hip,T,13),el=at(sh,U,14),ha=at(el,F,14),kn=at(hip,H,19),an=at(kn,S,19),hd=at(sh,T,10.5);
  if(U2!==undefined&&(U2!==U||F2!==F)){const e=at(sh,U2,14);o+='<g opacity=".5">';L(sh,e,5,'x');L(e,at(e,F2,14),4.5,'x');o+='</g>'}
  if(H2!==undefined&&(H2!==H||S2!==S)){const k=at(hip,H2,19),a=at(k,S2,19);o+='<g opacity=".5">';L(hip,k,6,'x');L(k,a,5,'x');L(a,at(a,S2-90,5),4,'x');o+='</g>'}
  L(hip,kn,6.5,'th');L(kn,an,5.5,'sn');L(an,at(an,ft===undefined?S-90:ft,6),4,'x');L(hip,mid,8.5,'tl');L(mid,sh,9.5,'to');if(h==='hp')o+=`<circle cx="${x}" cy="${y}" r="6.5" fill="var(--red)"/>`;L(sh,el,5.5,'ua');L(el,ha,4.5,'fa');if(h==='sh')o+=`<circle cx="${sh[0]}" cy="${sh[1]}" r="5.5" fill="var(--red)"/>`;
  o+=`<circle cx="${hd[0].toFixed(1)}" cy="${hd[1].toFixed(1)}" r="6.5" fill="var(--fg)"/>`;return{o,hands:[ha],sh,hip,kn,an}}
const figs={};
function fig(e){const lib=e.fig?e:LIB.find(l=>l.muscle===e.muscle&&l.eq===e.eq)||LIB.find(l=>l.muscle===({Legs:'Quads',Other:'Full body'}[e.muscle]||e.muscle))||LIB[0],m=e.muscle,key=lib.fig+m+e.eq;if(figs[key])return figs[key];
  const[a,b,pr]=FG[lib.fig],A=body(a),B=body(b,m),toks=pr.split(',');let under='',over='',disc=B.hands,cable;
  for(let i=0;i<toks.length;i++){const t=toks[i];if(/^c-?\d/.test(t)){cable=[+t.slice(1),+toks[++i]]}else if(t==='Bs')disc=[B.sh];else if(t==='Bh')disc=[[B.hip[0],B.hip[1]-9]];else if(t==='sled')over+=`<line x1="${B.an[0]+2}" y1="${B.an[1]-16}" x2="${B.an[0]+8}" y2="${B.an[1]+10}" stroke="var(--fg2)" stroke-width="6"/>`;else if(t==='shinpad')over+=`<circle cx="${B.an[0]}" cy="${B.an[1]-5}" r="5" fill="var(--fg2)"/>`;else if(t==='kpad')over+=seg(B.kn[0]-8,B.kn[1]-7,B.kn[0]+5,B.kn[1]-7,5);else if(t==='wheel')over+=`<circle cx="${B.hands[0][0]}" cy="${B.hands[0][1]}" r="7" fill="none" stroke="var(--fg2)" stroke-width="4"/>`;else if(PR[t])under+=PR[t]()}
  if(cable&&e.eq!=='cardio'){const h=lib.fig==='gkick'?[22,72]:B.hands[0];under+=seg(cable[0],cable[1],h[0].toFixed(1),h[1].toFixed(1),1.8)+`<circle cx="${cable[0]}" cy="${cable[1]}" r="3.5" fill="var(--fg2)"/>`}
  if(e.eq==='bar'){if(B.front)over+=seg(B.hands[0][0]-16,B.hands[0][1],B.hands[1][0]+16,B.hands[1][1],3)+[0,1].map(i=>{const x=B.hands[i][0]+(i?12:-15);return`<rect x="${x}" y="${B.hands[i][1]-11}" width="4" height="22" rx="1.5" fill="var(--fg2)"/>`}).join('');else over+=`<circle cx="${disc[0][0]}" cy="${disc[0][1]}" r="9.5" fill="var(--fg2)" stroke="var(--fg)" stroke-width="1.5"/><circle cx="${disc[0][0]}" cy="${disc[0][1]}" r="2.5" fill="var(--fg)"/>`}
  if(e.eq==='db')for(const h of B.hands)over+=`<rect x="${h[0]-8}" y="${h[1]-4.5}" width="5" height="9" rx="1.5" fill="var(--fg2)" stroke="var(--fg)"/><rect x="${h[0]+3}" y="${h[1]-4.5}" width="5" height="9" rx="1.5" fill="var(--fg2)" stroke="var(--fg)"/>`+seg(h[0]-4,h[1],h[0]+4,h[1],2.5,'var(--fg)');
  return figs[key]=`<svg class="fig" viewBox="-2 -16 104 116" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${under}${a===b?'':`<g opacity=".2">${A.o}</g>`}${B.o}${over}</svg>`}
