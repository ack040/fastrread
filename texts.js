/* Fast Reads — text library.
 *
 * To add a text, append an object to TEXTS below:
 *   id     unique, stable string (used to remember reading position — never reuse)
 *   title  shown in the library
 *   lang   "nl", "en" or "tr" (drives the language filter chips)
 *   level  free-form badge, e.g. "A2", "B1", "B2", "Easy", "Medium"
 *   tag    one-line description shown under the title
 *   body   the text itself. Blank lines separate paragraphs.
 *
 * Word counts are derived at load time, so nothing else needs updating.
 */
window.TEXTS = [

/* ─────────────────────────────  English  ───────────────────────────── */

{
  id: "en-speedreading",
  title: "How speed reading actually works",
  lang: "en",
  level: "Start here",
  tag: "What this app is doing to your eyes, and what it can't do",
  body: `You are reading this one word at a time, in a fixed place, and that is not how you normally read at all.

When you read a page of text, your eyes do not glide along the line. They jump. Each jump is called a saccade, and it lasts about twenty to forty milliseconds, during which you are effectively blind. Between the jumps your eyes stop for roughly a fifth of a second on a word, and that stop, the fixation, is when the actual reading happens. A practised reader makes about four of these stops every second, and roughly one jump in seven goes backwards, to a word already passed. Those backward jumps are called regressions, and most of them are not conscious decisions.

This is where a presentation like the one in front of you comes in. Rapid serial visual presentation, usually shortened to RSVP, shows the words to you instead of asking your eyes to go and find them. Because the text arrives in one place, you make almost no saccades, you make no regressions at all, and you never lose your line. In principle, the time saved by not moving your eyes is time you can spend reading.

The coloured letter is doing something specific. For any given word there is a point, slightly left of the middle, where the eye lands most efficiently. Reading researchers call it the optimal viewing position; software usually calls it the pivot. By colouring that letter and holding it in the same spot on the screen, the display lets you recognise each word without repositioning at all.

It is worth being honest about the limits. The claims made for speed reading, five or ten times faster with full comprehension, do not survive testing. The thing that gets faster is usually not reading but skipping. Comprehension holds up well at moderate gains, then it starts to fall, and the point where it falls depends on the person, the material and how familiar the subject already is. Difficult text taken at nine hundred words per minute is not read.

There is a second, subtler cost. Regressions are not purely a bad habit; they are also a repair mechanism. When a sentence turns out to mean something other than what you assumed, your eyes go back and fix it. This kind of display takes that option away, which is fine for a news article and much less fine for a contract or a proof.

So the useful way to use a tool like this is not as a superpower but as a pacer. Set a speed slightly above what feels comfortable and let it pull you along. Most people read prose at somewhere between two hundred and three hundred words per minute, so start there, and push up in steps of twenty five until you notice that you have arrived at the end of a paragraph without knowing what it said. That point, wherever it happens to be for you today, is your real ceiling. Work just underneath it, and it moves.`
},

{
  id: "en-multitasking",
  title: "The myth of multitasking",
  lang: "en",
  level: "Medium",
  tag: "Why switching costs more than the interruption itself",
  body: `Ask people whether they can do two things at once and most will say yes, and then produce evidence: they listen to music while they work, they cook while holding a conversation, they walk and talk. All of that is true and none of it is multitasking in the sense that matters.

The brain runs plenty of processes in parallel, but they are the automatic ones. Walking, chewing, breathing and, for an experienced driver, most of driving, are handled without conscious attention, and they stack on top of each other at little cost. What cannot be stacked are two tasks that both need the part of you that decides. There is only one of those, and it does one thing at a time.

What feels like doing two things at once is switching, very fast. Psychologists have been measuring the cost of that switching since the nineteen twenties, and it is remarkably stubborn. Every time the goal changes, the mind has to load the rules of the new task and suppress the rules of the old one, and both take time. In a laboratory the delay is a few tenths of a second, which sounds trivial. In an office it is far more, because the tasks are larger and their rules more complicated, and because the old task leaves residue: for some minutes after you switch away from a problem, part of your attention is still sitting on it.

The practical consequences are easy to observe and hard to accept. Work interrupted every few minutes takes much longer than the same work done in one block, and the difference is not the length of the interruptions. It is the reloading afterwards. People who are interrupted often also make more errors of a particular kind, the kind where a step is skipped rather than done wrongly, because that step was in the part of the plan that fell out of memory during the switch.

The awkward part is that switching feels good. Each new input is a small reward, and the sense of busyness is genuine even when the output is not. That is why the fix is never willpower. It is arrangement: fewer inputs within reach, longer blocks, one visible task, and somewhere to write the interrupting thought down so that it stops asking to be dealt with now.`
},

{
  id: "en-lighthouse",
  title: "The last winter of the light",
  lang: "en",
  level: "Story",
  tag: "Short fiction — a keeper, a storm, and a lens turned by hand",
  body: `For thirty-one years Anders had climbed the same hundred and forty steps twice a night, and for thirty-one years he had counted them, not because he might lose his place but because counting was what his hands and feet did while his mind was somewhere else.

The lamp did not need him any more. It had not needed him since the spring, when two engineers came out on the supply boat with a crate of equipment and a form for him to sign. They installed a sensor that measured the light of the sky, a motor that turned the lens, and a radio that reported to the mainland every hour whether the tower was well. When they left, one of them shook his hand and said that the automation would be finished in the winter, and that until then the station would keep a keeper, for safety.

So he kept it. He climbed at dusk and again at three in the morning, and he wrote in the log the wind, the visibility and the state of the sea, in the same square handwriting his predecessor had used, and his predecessor before him. Nobody read the log. He knew that. He wrote it anyway, because a light that nobody watches is only a machine, and because he had promised the sea nothing but had come to feel that he had.

In November the storms arrived early. On the ninth the wind rose to a note he had heard perhaps four times in his life, a note that is not a sound so much as a pressure, and at ten past two the lens stopped turning. The sensor was fine. The motor was fine. A gull, thrown by the wind through a pane that had been cracked since August, lay in the machinery with its wings spread as though it were still flying.

He lifted it out with his bare hands. Then he turned the lens himself, six hours of it, standing in the cold with the broken glass singing beside him, and he did not stop, and at half past eight in the morning a fishing boat out of the northern harbour passed the rocks with two hundred metres to spare and never knew there had been anything to know.

The engineers came back in February and finished the work. Anders signed another form. On the boat going in, a young man from the ministry asked whether he would miss it, and he said that he would miss the stairs, which was true, and left the rest of it where it belonged, which was out there, in the dark, turning.`
},

/* ─────────────────────────────  Nederlands  ───────────────────────────── */

{
  id: "nl-trein",
  title: "De trein van 7:42",
  lang: "nl",
  level: "A2",
  tag: "Kort verhaal — een gewone ochtend, een gewone trein",
  body: `Elke ochtend sta ik om kwart over zes op. Het is dan nog donker buiten, en ook in de zomer voelt het vroeg. Ik zet koffie, ik smeer twee boterhammen en ik luister naar het nieuws op de radio. Om tien over zeven pak ik mijn jas en loop ik naar het station.

Het station van mijn dorp is klein. Er zijn twee perrons, een automaat voor kaartjes en een bankje dat altijd nat is. Ik ken de mensen die er staan te wachten, maar ik weet hun namen niet. De man met de bruine hoed is er altijd het eerst. De vrouw met de hond leest elke dag een andere krant. Wij knikken naar elkaar en zeggen niets.

De trein van 7:42 is bijna nooit op tijd. Soms is hij twee minuten te laat, soms tien. Als het langer dan vijf minuten duurt, wordt iedereen op het perron even stil, alsof er iets ergs gebeurd is. Dan komt de stem uit de luidspreker: de trein naar Utrecht heeft een vertraging van ongeveer acht minuten, onze excuses voor het ongemak.

In de trein zoek ik altijd dezelfde plek: bij het raam, met mijn rug naar de rijrichting. Zo zie ik het landschap niet aankomen maar weggaan. Ik kijk naar de weilanden, de koeien, de sloten en de kleine bruggen. Er staat een reiger in het gras die elke dag op dezelfde plek lijkt te staan.

Na twintig minuten komt de stad. De huizen worden hoger, de tuinen kleiner en het licht verandert. Iedereen doet zijn jas dicht en gaat vast bij de deur staan, ook al duurt het nog drie minuten.

Om tien over acht stap ik uit. De dag kan beginnen.`
},

{
  id: "nl-stroopwafel",
  title: "De stroopwafel",
  lang: "nl",
  level: "A2 / B1",
  tag: "Van goedkope restjes tot nationaal symbool",
  body: `Bijna elke Nederlandse supermarkt heeft een schap vol stroopwafels, en bijna elke Nederlander heeft een mening over de juiste manier om er een te eten. Toch is de koek zelf jonger dan veel mensen denken.

Het verhaal begint in Gouda, ergens tussen het einde van de achttiende en het begin van de negentiende eeuw. Een bakker zocht een manier om restjes te gebruiken: oud deeg, kruimels en een beetje siroop. Hij bakte dunne wafels, sneed ze doormidden en plakte ze aan elkaar met stroop. Het resultaat was goedkoop, zoet en stevig genoeg om mee te nemen naar het werk. Lange tijd heette het dan ook de koek van de arme man.

In de negentiende eeuw telde Gouda tientallen stroopwafelbakkers. De koek reisde met de markt mee naar andere steden en werd langzaam een landelijk product. Pas veel later kwam hij in de fabriek terecht, verpakt per tien in een pak, met een houdbaarheidsdatum erop.

Over de juiste manier om een stroopwafel te eten wordt nog altijd gediscussieerd. De bekendste methode is om de wafel op een kop thee of koffie te leggen. De damp warmt de koek van onderen op, de stroop wordt zacht en de wafel buigt licht door. Wie te lang wacht, ziet zijn koek in de kop vallen. Dat hoort erbij.

Op de markt kun je ze ook vers krijgen, warm van het ijzer en zo groot als een klein bord. Voor veel mensen is dat het echte werk, en zijn de pakken uit de supermarkt vooral een herinnering aan hoe het eigenlijk hoort te smaken.`
},

{
  id: "nl-fietsen",
  title: "Waarom fietst iedereen in Nederland?",
  lang: "nl",
  level: "B1",
  tag: "Geen natuurwet, maar een keuze uit de jaren zeventig",
  body: `Wie voor het eerst in Nederland aankomt, valt meestal één ding meteen op: de fietsen. Ze staan in rijen van honderden voor het station, ze rijden in dikke stromen door de stad en ze hebben hun eigen paden, hun eigen stoplichten en hun eigen regels. Er zijn in Nederland meer fietsen dan inwoners. Voor veel buitenlanders lijkt dat een soort natuurwet, iets wat nu eenmaal bij het land hoort, zoals de molens en de kaas. Maar dat klopt niet. De fietscultuur van vandaag is gemaakt, en nog niet eens zo lang geleden.

In de jaren zestig ging het namelijk de andere kant op. Nederland werd rijker, er kwamen steeds meer auto's en steden werden verbouwd voor het verkeer. Grachten werden gedempt om er wegen van te maken, oude wijken verdwenen voor brede straten, en het aantal fietsers daalde jaar na jaar. Tegelijk stegen de ongelukken. In 1971 kwamen er in het verkeer meer dan drieduizend mensen om, onder wie honderden kinderen.

Dat laatste cijfer werd het begin van een beweging. Onder de naam Stop de Kindermoord gingen ouders de straat op. Ze eisten veilige routes naar school en bezetten kruispunten waar kinderen waren verongelukt. Kort daarna kwam de oliecrisis van 1973. Benzine werd duur en schaars, en het kabinet riep autoloze zondagen uit. Wekenlang lagen de snelwegen er leeg bij en speelden mensen op het asfalt.

De twee gebeurtenissen samen zorgden voor een politieke omslag. Gemeenten begonnen te bouwen: aparte fietspaden, kruispunten waar de fietser voorrang kreeg, en wijken waar de auto te gast was. Dat was geen project van één jaar maar van tientallen jaren, straat voor straat, budget na budget.

Het resultaat is dat fietsen in Nederland zelden een sportieve keuze is en bijna nooit een politiek statement. Het is gewoon de snelste en makkelijkste manier om ergens te komen. Mensen fietsen in een pak, in een jurk, met twee kinderen voorop en een tas met boodschappen achterop, en meestal zonder helm. Niet omdat ze dapper zijn, maar omdat de weg onder hen daarvoor ontworpen is.`
},

{
  id: "nl-direct",
  title: "Waarom Nederlanders zo direct zijn",
  lang: "nl",
  level: "B1 / B2",
  tag: "Botheid of eerlijkheid? Een kleine handleiding",
  body: `Wie in Nederland komt werken, hoort binnen een paar weken dezelfde klacht van andere buitenlanders: Nederlanders zijn zo bot. Ze zeggen precies wat ze denken, ze onderbreken je in een vergadering en ze vertellen je zonder omweg dat je voorstel niet goed is. In veel landen zou zo'n opmerking het einde van een samenwerking betekenen. Hier drinkt iedereen daarna gewoon koffie.

Nederlanders zelf noemen het geen botheid maar eerlijkheid, en ze zijn er meestal trots op. Achter die trots zit een oude gedachte: als je iets vindt, moet je het zeggen, want anders kan er niet over gesproken worden. Beleefdheid die informatie verbergt is in die logica juist onbeleefd, omdat de ander er niets mee kan.

Er is nog een woord dat helpt om het te begrijpen: overleg. Beslissingen worden hier zelden van bovenaf opgelegd; ze worden uitgepraat, soms eindeloos. Iedereen aan tafel mag bezwaar maken, ongeacht functie of leeftijd. Dat systeem werkt alleen als mensen hun bezwaar ook echt uitspreken, en dus is directheid geen karaktertrek maar een voorwaarde.

Toch betekent dat niet dat er geen regels zijn. Kritiek gaat over het werk en bijna nooit over de persoon. Wie iets zegt, verwacht dat je terugpraat; zwijgen wordt gelezen als instemming, niet als hoffelijkheid. En na de vergadering is het klaar. Het onderwerp wordt niet meegenomen naar de gang, en niemand verwacht een verontschuldiging voor een stevig gesprek.

Voor wie eraan gewend is, is dat rustgevend. Je hoeft niet te raden wat iemand eigenlijk bedoelt, want dat heeft hij net gezegd.`
},

{
  id: "nl-niksen",
  title: "Niksen: de kunst van niets doen",
  lang: "nl",
  level: "B2",
  tag: "Een Nederlands woord dat in het buitenland beroemd werd",
  body: `Een paar jaar geleden ontdekte de internationale pers een Nederlands woord dat de Nederlanders zelf nauwelijks gebruikten: niksen. Het stond ineens in tijdschriften in New York en Londen, meestal met een foto van iemand die met een kop thee uit het raam staart, en met de belofte dat dit het antwoord was op de burn-out. Nederlanders lazen het met licht ongemak. Niksen is namelijk geen levenskunst en zeker geen exportproduct. Het is gewoon niets doen, en het heeft in het Nederlands altijd een ondertoon van verwijt gehad. Zit niet zo te niksen.

Toch zit er iets waars in die aandacht. Niets doen is moeilijker geworden dan het was. Vroeger zaten er vanzelf gaten in de dag: wachten op de bus, wachten in de rij, wachten tot het eten klaar was. Die gaten zijn opgevuld. In elke wachtrij staat nu een scherm, en op elk scherm staat iets wat net interessant genoeg is. We hebben de verveling niet afgeschaft, we hebben haar alleen onbereikbaar gemaakt.

Dat is jammer, want het brein doet meer als het niets te doen heeft dan je zou denken. Zodra de aandacht niet op een taak gericht is, wordt een netwerk actief dat onderzoekers het default mode network noemen. In die toestand herhaalt het brein herinneringen, legt het verbanden tussen dingen die ver uit elkaar lagen, en werkt het door aan problemen die je allang had opgegeven. Het is geen toeval dat mensen hun beste ideeën zelden achter hun bureau krijgen, maar onder de douche, tijdens het lopen of vlak voor het inslapen.

Niksen laat zich dus slecht plannen, en dat is precies het probleem met elk artikel dat er een methode van maakt. Zodra je niets doet om er beter van te worden, is het weer werk. Wat wel helpt is bescheidener: laat de telefoon liggen als je staat te wachten, loop een keer zonder podcast, kijk uit het raam van de trein in plaats van naar je scherm.

Het aardige is dat het niet lang hoeft te duren. Een paar minuten zonder input per dag is al iets heel anders dan geen enkele. En als je je daarbij verveelt, doe je het waarschijnlijk goed.`
},

{
  id: "nl-water",
  title: "Nederland en het water",
  lang: "nl",
  level: "B2 / C1",
  tag: "Van middeleeuwse kaden tot Ruimte voor de Rivier",
  body: `Er bestaat een uitdrukking die iedere Nederlander kent: God schiep de wereld, maar de Nederlanders schiepen Nederland. Zoals de meeste uitdrukkingen is hij te groot en toch niet helemaal onwaar. Ongeveer een kwart van het land ligt onder zeeniveau, en zonder dijken, duinen, dammen en gemalen zou een groot deel van de Randstad water zijn.

Het begon klein. In de middeleeuwen bouwden boeren lage kaden om hun land tegen het water te beschermen. Wie een dijk had, moest hem ook onderhouden, en omdat water zich niets aantrekt van eigendomsgrenzen moesten buren wel samenwerken. Zo ontstonden de waterschappen, bestuurslichamen met eigen belastingen en eigen rechtspraak. Ze zijn ouder dan de Nederlandse staat en ze bestaan nog steeds; nog altijd kunt u er eens in de vier jaar voor stemmen.

Met de windmolen kwam de volgende stap. Een molen kon water uit een polder tillen en in een ringvaart pompen, en met een reeks molens achter elkaar kon een heel meer worden drooggelegd. In de zeventiende eeuw gebeurde dat op grote schaal, betaald door kooplieden die er landbouwgrond voor terugkregen. De Beemster, drooggelegd in 1612, is nog altijd een landschap van rechte lijnen: een tekening op ware grootte.

Maar het water gaf niet op. In de nacht van 31 januari op 1 februari 1953 kwamen een zware noordwesterstorm en springtij samen. De dijken in Zeeland en Zuid-Holland braken op honderden plaatsen. Meer dan achttienhonderd mensen verdronken, tienduizenden dieren gingen verloren en hele dorpen stonden wekenlang onder water. De ramp veranderde het land. Binnen enkele weken werd de Deltacommissie ingesteld, en het antwoord werd een bouwproject van veertig jaar: de Deltawerken.

Het idee was eenvoudig en radicaal tegelijk. Door zeearmen af te sluiten werd de kustlijn korter, en een kortere kust betekende minder dijk om te bewaken. Bij de Oosterschelde ging dat bijna mis. Vissers en natuurbeschermers voerden jarenlang actie tegen een gesloten dam, omdat die het getij en daarmee het hele ecosysteem zou doden. Uiteindelijk koos het parlement voor de duurste oplossing: geen dam maar een stormvloedkering met tweeënzestig schuiven, die normaal openstaan en alleen bij hoogwater sluiten.

Dat compromis kondigde de moderne aanpak aan. Waar Nederland eeuwenlang tegen het water vocht, wordt er nu ruimte voor gemaakt. In het programma Ruimte voor de Rivier werden dijken landinwaarts verlegd, uiterwaarden afgegraven en nevengeulen gegraven, zodat een hoge Rijn zich kan uitspreiden in plaats van zich op te stapelen. Het is een stille erkenning van iets wat elke waterbouwer weet: je kunt water sturen, maar tegenhouden lukt nooit voor altijd.`
},

/* ─────────────────────────────  Türkçe  ───────────────────────────── */

{
  id: "tr-kahve",
  title: "Kahvenin uzun yolculuğu",
  lang: "tr",
  level: "Medium",
  tag: "Yemen'den İstanbul'a, oradan bütün dünyaya",
  body: `Bugün dünyada her gün yaklaşık iki milyar fincan kahve içiliyor. Bu kadar yaygın bir alışkanlığın başlangıcı ise oldukça dar bir coğrafyada, Yemen'in dağlık bölgelerinde saklı.

Kahve bitkisi aslında Etiyopya kökenli. Anlatılan hikâyeye göre Kaldi adında bir çoban, keçilerinin belli bir çalının meyvesini yedikten sonra gece boyunca uyumadığını fark etmiş. Hikâyenin doğruluğu şüpheli, ama kahvenin Kızıldeniz'i geçip Yemen'e ulaştığı ve asıl orada bir içeceğe dönüştüğü kesin. On beşinci yüzyılda Yemen'deki tekkelerde, gece boyunca süren zikirlerde uyanık kalmak için kahve pişiriliyordu. İçeceğin adı da oradan geliyor: Arapça kahve kelimesi başlangıçta şarap anlamında kullanılıyordu, ve yeni içecek onun yerini aldığı için aynı adı devraldı.

Kahve Yemen'den Mekke'ye, oradan Kahire ve Şam'a yayıldı. On altıncı yüzyılın ortasında İstanbul'a ulaştığında ise yalnızca bir içecek değil, bir mekân da beraberinde geldi. 1554'te Tahtakale'de açılan iki kahvehane, şehirde daha önce benzeri olmayan bir şeyi mümkün kıldı: insanların ibadet için ya da ticaret için değil, sadece oturup konuşmak için toplandığı bir yer.

Bu yüzden kahvehaneler kısa sürede şüphe topladı. Devlet için asıl mesele kahvenin kendisi değil, orada ne konuşulduğuydu. On altıncı ve on yedinci yüzyıllarda kahvehaneler defalarca kapatıldı, yasaklar kondu, sonra sessizce gevşetildi. Hiçbiri işe yaramadı. Yasak ne kadar sıkı olursa olsun, kahvehane geri geliyordu.

Avrupa'ya geçişi de benzer bir yol izledi. Venedik tüccarları içeceği on yedinci yüzyılın başında getirdi; Londra'da, Paris'te, Viyana'da açılan kahvehaneler yine aynı işlevi gördü. Londra'daki bazı kahvehanelerde tüccarlar gemi haberlerini takip ediyordu; bunlardan biri zamanla Lloyd's sigorta şirketine dönüştü. Bir başkası, hisse alım satımının yapıldığı yer olarak borsanın çekirdeğini oluşturdu.

Yani kahvenin tarihi aslında bir içeceğin değil, insanların bir araya gelme biçiminin tarihi. Uyanık tutan bir bitki, uyanık kalmanın işe yaradığı bir dünya kurdu.`
},

{
  id: "tr-erteleme",
  title: "Neden erteleriz?",
  lang: "tr",
  level: "Medium",
  tag: "Tembellikle ilgisi yok — asıl mesele duyguyla",
  body: `Erteleme, çoğu insanın kendisiyle ilgili bildiği ama açıklayamadığı bir davranıştır. Yapılması gereken iş bellidir, süre bellidir, sonucun kötü olacağı da bellidir; yine de kalkıp başka bir şey yaparız. Bunu tembellikle açıklamak kolay, ama doğru değil. Tembel bir insan hiçbir şey yapmaz; erteleyen insan genellikle çok şey yapar, sadece yapması gerekeni yapmaz.

Son yıllarda yapılan çalışmalar erteleme davranışını zaman yönetiminin değil, duygu düzenlemesinin bir sorunu olarak ele alıyor. Bir işe başlamadan önce o işin uyandırdığı duyguyu hissederiz: sıkıntı, belirsizlik, başarısız olma ihtimali, ya da sadece nereden başlayacağını bilememenin verdiği bulanıklık. Erteleme, o duygudan kaçmanın en hızlı yoludur. Kaçış işe de yarar; kişi işi bıraktığı anda gerçekten rahatlar. Sorun şu ki bu rahatlama, kaçınma davranışını ödüllendirir ve bir dahaki sefere kaçmak biraz daha kolay olur.

İkinci etken zamanı algılama biçimimiz. İnsan zihni gelecekteki bir ödülü ya da cezayı bugünkünden çok daha küçük görür. Bir hafta sonraki teslim tarihi soyut bir bilgidir; bu akşamki rahatlık ise somuttur. Tarih yaklaştıkça denklem tersine döner, çünkü ceza artık yakındır. Son geceye kalan işlerin bir anda yapılabilmesinin sebebi budur; irade birdenbire güçlenmez, sadece iki seçenek arasındaki fark değişir.

Bunun pratik sonucu şu: erteleme ile mücadele motivasyonla değil, düzenlemeyle olur. İşe başlamayı kolaylaştıran her şey işe yarar. Görevi utanç verici derecede küçük bir ilk adıma bölmek, çalışmaya başlama saatini önceden belirlemek, dikkat dağıtan şeyleri fiziksel olarak uzaklaştırmak, ilk oturumu kısa tutmak.

Bir de affetmek var. Bir çalışmada, ilk sınav için ertelediklerinden dolayı kendilerini suçlamayı bırakan öğrencilerin bir sonraki sınava daha az erteleyerek hazırlandığı görüldü. Mantıklı geliyor: eğer masaya oturmak aynı zamanda kendine kızmak demekse, masa daha da itici bir yer hâline gelir.`
},

{
  id: "tr-unutmak",
  title: "Unutmanın faydası",
  lang: "tr",
  level: "Medium",
  tag: "Hafıza bir depo değil — silmek de işin bir parçası",
  body: `Hafızayı genellikle bir depo gibi düşünürüz: içine koyduğumuz şeyler orada durur, unutmak ise bir arıza, bir kayıptır. Bu benzetme rahatlatıcı ama yanlış. Unutmak hafızanın bozulması değil, çalışma biçiminin bir parçası.

Bunu en iyi gösteren şey, unutamamanın nasıl bir şey olduğudur. Hipertimezi denen çok nadir bir durumda insanlar hayatlarının neredeyse her gününü ayrıntısıyla hatırlar. Kulağa bir üstünlük gibi geliyor, ama bu kişilerin anlattıkları çoğunlukla bunun tersini söyler: geçmiş sürekli araya girer, önemsiz ayrıntılar önemli olanlarla aynı canlılıkta geri gelir ve bir olayı geride bırakmak zorlaşır. Her şeyi hatırlamanın bedeli, seçememektir.

Beynin yaptığı şey aslında sürekli bir eleme. Bir bilgiyi ne kadar sık kullanırsanız erişimi o kadar kolaylaşır; kullanmadıklarınız geri plana düşer. Bu, silinmek değil, bastırılmaktır. Yıllardır aklınıza gelmeyen bir ismin doğru ipucuyla aniden geri gelmesinin sebebi budur.

Unutmanın ikinci faydası genelleme. Her olayı ayrı ayrı ve eksiksiz saklasaydık aralarındaki ortak örüntüyü göremezdik. Yüzlerce farklı köpeği tek tek hatırlamak yerine köpek kavramını taşıyoruz, çünkü ayrıntılar silinirken ortak olan kalıyor. Öğrenmek büyük ölçüde doğru şeyleri unutabilmektir.

Bunun sınava çalışan biri için pratik bir sonucu var. Bir metni tekrar tekrar okumak tanıdıklık hissi yaratır ve bu his kolayca öğrenmeyle karıştırılır. Oysa hafızayı güçlendiren şey bilgiyi geri çağırmaya çalışmaktır: kitabı kapatmak, hatırlamaya uğraşmak, hatırlayamamak, sonra bakmak. Zor gelir, verimsiz hissettirir, ve tam da bu yüzden işe yarar. Zahmetsizce geri gelen bir bilgi, sistemin üzerinde çalışmasına gerek duymadığı bir bilgidir.`
},

{
  id: "tr-harf-devrimi",
  title: "Bir ülke alfabesini nasıl değiştirdi?",
  lang: "tr",
  level: "Long",
  tag: "1928 Harf Devrimi ve bedeli",
  body: `1 Kasım 1928'de Türkiye Büyük Millet Meclisi bir kanun kabul etti ve ülke, birkaç ay içinde okuma yazma biçimini tümüyle değiştirdi. Arap harfleri bırakıldı, Latin alfabesine dayanan yeni bir Türk alfabesi kabul edildi. Böyle bir kararın ne kadar büyük olduğunu anlamak için, bugün gördüğünüz her tabelanın, her gazetenin, her defterin bir gecede okunamaz hâle geldiğini düşünmek yeterli.

Değişimin gerekçesi teknik bir sorundan geliyordu. Arap alfabesi Arapça için tasarlanmıştı ve Arapçada üç temel ünlü vardır. Türkçede ise sekiz ünlü var, üstelik bu ünlüler kelimenin anlamını doğrudan belirliyor. Aynı yazım, okuyanın tahminine göre birkaç farklı kelimeye karşılık gelebiliyordu. Deneyimli okurlar doğru kelimeyi bağlamdan çıkarıyordu, ama öğrenmesi zordu ve okuryazarlık oranı çok düşüktü.

Hazırlık uzun sürmedi. 1928 yazında bir dil komisyonu kuruldu. Komisyon beş yıllık bir geçiş dönemi önerdi; Mustafa Kemal bunu fazla buldu ve süre önce birkaç aya, sonra pratikte birkaç haftaya indi. Kendisi de bir tebeşir ve kara tahtayla şehir şehir dolaştı, meydanlarda yeni harfleri anlattı. O döneme ait fotoğraflarda hep aynı sahne var: bir tahta, bir kalabalık, ve tahtadaki büyük harfler.

Ocak 1929'da Millet Mektepleri açıldı. On altı ile kırk yaş arasındaki herkesin devam etmesi beklenen bu kurslarda birkaç yıl içinde milyonlarca kişi yeni alfabeyi öğrendi. Okuryazarlık oranı gerçekten de hızla yükseldi.

Bedeli ise başka bir yerde ödendi. Yeni alfabeyle büyüyen kuşak, kendisinden önce yazılmış hiçbir şeyi doğrudan okuyamıyordu. Mezar taşları, aile mektupları, arşiv belgeleri, birkaç yüzyıllık edebiyat; hepsi uzman işi hâline geldi. Bir toplumun kendi geçmişiyle arasına giren bu mesafe, devrimin en çok tartışılan yanı olmaya devam ediyor.

Bugün Türkiye'de yazı meselesi kapanmış görünüyor; kimse alfabeyi tartışmıyor. Ama tartışma zaten hiçbir zaman harflerle ilgili değildi. Bir toplumun neyi kolayca okuyabileceğine karar vermek, aynı zamanda neyi unutacağına da karar vermektir.`
},

{
  id: "tr-son-vapur",
  title: "Son vapur",
  lang: "tr",
  level: "Story",
  tag: "Kısa hikâye — bir iskele, bir bekçi, bir kapanış kararı",
  body: `Vapurun son seferi on bir buçuktaydı ve Nadir otuz iki yıldır o seferi kaçırmamıştı.

İskelede çalışan biri için bu marifet sayılmazdı; zaten orada oturuyordu, iskelenin üstündeki iki odalı memur lojmanında. Ama Nadir'in derdi vapura binmek değildi. Son vapur kalktıktan sonra iskelenin ışıklarını söndürmek, kapıyı kilitlemek ve denize bakan tarafta bir sigara içmek onun işiydi. Kırk yıl önce babası da aynı işi yapmıştı; aynı iskelede, aynı saatte.

Yaz akşamları son vapur kalabalık olurdu. Kışın bazen üç beş kişi binerdi, bazen kimse. Nadir yolcuları isimlerinden değil alışkanlıklarından tanırdı: hep en arkaya oturan kadın, güverteye çıkıp hava ne olursa olsun içeri girmeyen adam, her cuma aynı naylon poşetle gelen çocuk. Yıllar içinde çocuk büyüdü, poşet çantaya döndü, sonra bir gün gelmemeye başladı.

Kapanma kararı iki satırdı. Yolcu sayısındaki düşüş nedeniyle iskelenin hizmete kapatılacağı, ilgili personelin başka bir birime nakledileceği yazıyordu. Tarih de verilmişti: otuz bir Aralık.

O akşam hava sertti, poyraz vardı. Nadir iskeleyi her zamanki gibi süpürdü, camları sildi, saatin altındaki tahtayı düzeltti. On bir buçukta vapur geldi, üç kişi indi, kimse binmedi. Kaptan kornaya bastı ve elini kaldırdı; Nadir de kaldırdı. Vapur döndü, ışıkları küçüldü ve karşı kıyının ışıklarına karıştı.

Sonra Nadir içeri girdi, ışıkları söndürdü, kapıyı kilitledi ve denize bakan tarafta bir sigara içti. Yapacak başka bir iş yoktu. Ama otuz iki yıldır yaptığı şey buydu, ve o akşam da yaptı. Sabaha karşı bir ara, kimsenin görmediği bir saatte, iskelenin tahtaları her zamanki gibi gıcırdadı.`
}

];
