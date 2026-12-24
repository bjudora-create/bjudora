const items={
mine:{title:'Be Mine',price:79,to:'Mila',from:'Alex',tease:'En liten fråga till dig',message:'Jag har bokat soffan för två. Du väljer filmen, jag fixar jordgubbarna. Vi ses den 14 februari!'},
mon:{title:'Mon Amour',price:129,to:'Amélie',from:'Noah',tease:'Ett brev till dig',since:'2024-06-08',message:'Jag tänker fortfarande på kvällen när vi missade sista bussen. Vi gick hem i regnet och du höll min hand hela vägen. Jag hade gärna gått ett varv till.\n\nVill du gå samma väg med mig i år?',date:'14 februari 2027 · 18.00',place:'Vid vår gamla busshållplats',photos:[]},
dark:{title:'After Dark',price:199,to:'Eden',from:'Sam',tease:'En hemlig dejt',code:'1402',hint:'Alla hjärtans dag, dag och månad (DDMM)',date:'14 februari 2027 · 19.30',place:'Vid entrén till vår första biograf',message:'Ta på dig något svart och lämna kvällen fri. Jag har ordnat en privat visning av filmen vi aldrig såg klart.',photos:[]}};

const seasonDay=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Stockholm'}).slice(5)
const groups={valentine:seasonDay>='12-01'||seasonDay<='02-14'?'Alla hjärtans dag':'Kärlek & överraskningar',wedding:"Bröllop",fest:"Födelsedag",student:"Student",baby:"Babyshower",custom:"Custom Made"}
const more={
 fest:[
 ["disco","Disco","Födelsedagsfest","Nora fyller 25","13 mars 2027","19.00","Studio 7 · Malmö","Ta på dig något som glittrar och skicka din bästa danslåt. Vi börjar med pizza och slutar när sista låten tonat ut.","Silver eller glitter","#153358"],
 ["cherry","Cherry","Födelsedagsbrunch","Mina fyller 20","17 april 2027","12.00","Rosa rummet · Lund","Jag dukar upp till brunch med nygräddade våfflor, rosa tårta och alldeles för många körsbär. Kom hungrig!","Något rosa","#77132d"],
 ["midnight","Midnight","Överraskningsfest","Adam fyller 30","22 maj 2027","18.30","Salong Guld · Stockholm","Schh, Adam vet ingenting! Kom en halvtimme före honom så att vi hinner samlas innan han öppnar dörren.","Svart och guld","#ffe1a4"]],
 student:[
 ["utspring","Utspring","Studentmottagning","Elsas student","11 juni 2027","15.00","Familjens trädgård · Örebro","Klockan tolv springer jag ut från skolan. På eftermiddagen väntar sommarbuffé och jordgubbstårta i trädgården. Kom förbi när du kan!","Öppet hus till 19.00","#fff2c3"],
 ["examen","Sommar","Examensmiddag","Leos examen","5 juni 2027","17.00","Orangeriet · Växjö","Efter tre år av sena kvällar är sista tentan skriven. Nu vill jag samla alla som hejat på mig längs vägen.","Middagen serveras 17.30","#173d69"],
 ["skala","Guldregn","Studentfest","Klassfesten","18 juni 2027","20.00","Terrassen · Göteborg","En sista kväll med klassen. Vi har samlat bilder från tre år tillsammans och vill ha med din favorit också.","Ta med studentmössan","#ffdf9a"]],
 baby:[
 ["teddy","Teddy","Babyshower","För Olivia","25 april 2027","14.00","Lilla salongen · Stockholm","Vi överraskar Olivia med en eftermiddag bland vänner. Skriv gärna en hälsning till den lilla så samlar vi alla brev i en minneslåda.","Kom gärna en kvart innan Olivia","#58311f"],
 ["sky","Lilla molnet","Gender reveal","Vem är du?","16 maj 2027","13.00","Glashuset · Göteborg","Vi får veta tillsammans när vi skär första biten av tårtan. Innan dess får alla gissa och lämna sitt bästa namnförslag.","Tårtan skärs 14.00","#752e22"],
 ["sage","Salvia","Namngivning","Lilla Alba","29 augusti 2027","11.00","Äppelgården · Uppsala","Välkommen att fira Alba under äppelträden. Efter en kort ceremoni bjuder vi på lunch och sång.","Barn är varmt välkomna","#253f2c"]],
 surprise:[
 ["resa","Bon voyage","Hemlig resa","Packa väskan","En ledtråd","Paris","Vår första resa på tu man hand","Du behöver en ledig helg och bekväma skor. Vi ska till staden där vi alltid sagt att vi ska äta croissanter till frukost.","Vi åker till Paris den 8 maj!","#582432"],
 ["ring","För alltid","Förlovning","Du och jag","En fråga","För alltid?","Vid bryggan där vi sågs","Vi satt kvar på bryggan tills solen gick upp. Sedan dess har jag velat dela alla mina morgnar med dig.","Vill du gifta dig med mig?","#542412"],
 ["bestie","Min tärna","Till min bästa vän","Kära Sara","Ett uppdrag","Vid min sida","Från din vän Alma","Du var den första jag ringde när vi förlovade oss. Nu har jag ännu en fråga som bara du kan svara på.","Vill du vara min brudtärna?","#391736"]]}
const cards=new Map()
for(const [g,list] of Object.entries(more))list.forEach(([id,title,type,name,date,time,place,text,extra,color],n)=>cards.set(id,{id,title,type,name,date,time,place,text,extra,color,g,n}));

const designs={
amour:{title:"Amour",names:["Elise","Gabriel"],type:"Vårt bröllop",date:"2027-08-14T16:00:00+02:00",osa:"2027-07-14",city:"Stockholm",place:"Rosendals Trädgård",address:"Rosendalsvägen 38, Stockholm",dress:"Mörk kostym",intro:"En sensommarkväll bland rosorna, ett löfte och ett dansgolv. Vi hoppas att du vill vara där när vi säger ja till varandra.",events:["Vigsel i trädgården","Skål bland rosorna","Middag i växthuset","Första dansen"],times:["16.00","16.45","18.00","21.00"],demo:true},
lumiere:{title:"Lumière",names:["Clara","Hugo"],type:"Vi gifter oss",date:"2027-06-12T15:00:00+02:00",osa:"2027-05-01",city:"Göteborg",place:"Gunnebo Slott",address:"Christina Halls väg, Mölndal",dress:"Sommarkavaj",intro:"Vi har drömt om ett långt bord med alla vi älskar, mitt i den ljusa junikvällen. Nu vill vi bjuda dig till bords.",events:["Vigsel i slottsparken","Mingel på terrassen","Bröllopsmiddag","Tårta och dans"],times:["15.00","16.00","17.30","20.30"],demo:true},
noor:{title:"Noor",names:["Amina","Yusuf"],type:"Vår nikkah",date:"2027-09-04T17:00:00+02:00",osa:"2027-08-04",city:"Malmö",place:"Katrinetorp Landeri",address:"Katrinetorps allé 1, Malmö",dress:"Festlig, täckande klädsel",intro:"Med tacksamhet till Allah och tillsammans med våra familjer bjuder vi in dig till vår nikkah. Det skulle glädja oss att få dela denna stund med dig.",events:["Välkomsthälsning","Nikkah och dua","Gemensam middag","Te och bröllopstårta"],times:["17.00","17.30","18.30","20.00"],demo:true}
};

