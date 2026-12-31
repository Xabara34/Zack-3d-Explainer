// Demonstration content for the three residences. Plans are drawn from the 3D models, in metres.
const R=(id,x,y,w,h,name,img,cap,cls='')=>({id,x,y,w,h,name,img,cap,cls});
export const HOMES=[
{id:'long-water',name:'Long Water',hour:'Dawn',when:'Before sunrise',place:'On the coast',hero:'long_hero',peek:'long_terrace',
 lead:'The house sits low behind seventeen metres of dark water. At first light the pool holds the whole façade, and for a few minutes there are two of it.',
 facts:[['Best hour','Dawn'],['Setting','Coast, single plot'],['Bedrooms','Three'],['Interior','About 240 m²'],['Outside','Pool and stone terrace']],
 view:'-8.6 -10.6 24 33.4',
 rooms:[R('pool',-7,3.4,13,16.8,'Pool','long_hero','The pool: dark-bottomed, level with the terrace','water'),R('terrace',-13,-.2,27,3.4,'Terrace','long_terrace','The terrace: stone underfoot, cedar overhead'),R('living',-7,-8.1,9,7.9,'Living room','long_living','The living room: the front wall slides away'),R('kitchen',2,-8.1,7,7.9,'Kitchen','long_kitchen','The kitchen: island first, then the sea')],
 gallery:[['long_terrace','Along the terrace, before the lamps go out'],['long_living','The living room with the glass wall open'],['long_chair','Reading corner, walnut wall'],['long_noon','The same room at midday']]},
{id:'noon-court',name:'Noon Court',hour:'Noon',when:'Sun overhead',place:'Inland, walled garden',hero:'court_shade',peek:'court_noon',
 lead:'From outside it is one plain wall with a gap in it. Inside, four wings face a court with a pool and an old tree, and the shade moves round the house like a guest.',
 facts:[['Best hour','Noon'],['Setting','Inland, walled garden'],['Bedrooms','Four'],['Interior','About 420 m²'],['Outside','Open court with pool']],
 view:'-15 -22 30 30',
 rooms:[R('living',-8.4,-20.6,16.8,6.2,'Living room','court_living','The living room: open to the court on its long side'),R('west',-13.6,-14.4,5.2,16.8,'Bedrooms','court_noon','The west wing: four bedrooms behind the gallery'),R('east',8.4,-14.4,5.2,16.8,'Dining','court_shade','The east wing: dining, with lamps low over the table'),R('court',-6,-12,12,12,'','court_noon','The court: pale stone, open joints, one tree'),R('pool',-4.5,-10.5,3,9,'Pool','court_shade','The pool: cool air for the rooms around it','water'),R('entry',-2,2.6,4,4.2,'Entry','court_above','The entrance: a single gap in the wall')],
 gallery:[['court_noon','The court from the entrance gallery'],['court_living','The living room, looking out'],['court_above','One wall, one opening'],['court_shade','By the pool at half past twelve']]},
{id:'last-light',name:'Last Light',hour:'Dusk',when:'After sunset',place:'In the city, top floor',hero:'last_hero',peek:'last_dining',
 lead:'Sixteen metres of glass and very little else. The lamps stay low on purpose, so when the city switches on, it does so inside the room.',
 facts:[['Best hour','Dusk'],['Setting','City, top floor'],['Bedrooms','Two'],['Interior','About 160 m²'],['Outside','Skyline on two sides']],
 view:'-9.5 -11 19 13.5',
 rooms:[R('living',-8,-8.8,10.6,6.6,'Living room','last_hero','The living room: a sofa set along the skyline'),R('corner',-8,-2.2,10.6,3.2,'Reading corner','last_corner','The reading corner: one chair, turned to the glass'),R('dining',2.6,-8.8,5.4,9.8,'Dining','last_dining','Dining: the table sits where two walls of glass meet')],
 gallery:[['last_hero','Twenty minutes after sunset'],['last_dining','The table by the corner glass'],['last_corner','The lounge chair and the towers beyond it']]}
];
