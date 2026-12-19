const names = ['Gênesis','Êxodo','Levítico','Números','Deuteronômio','Josué','Juízes','Rute','1 Samuel','2 Samuel','1 Reis','2 Reis','1 Crônicas','2 Crônicas','Esdras','Neemias','Ester','Jó','Salmos','Provérbios','Eclesiastes','Cânticos','Isaías','Jeremias','Lamentações','Ezequiel','Daniel','Oseias','Joel','Amós','Obadias','Jonas','Miqueias','Naum','Habacuque','Sofonias','Ageu','Zacarias','Malaquias','Mateus','Marcos','Lucas','João','Atos','Romanos','1 Coríntios','2 Coríntios','Gálatas','Efésios','Filipenses','Colossenses','1 Tessalonicenses','2 Tessalonicenses','1 Timóteo','2 Timóteo','Tito','Filemom','Hebreus','Tiago','1 Pedro','2 Pedro','1 João','2 João','3 João','Judas','Apocalipse'];
const counts = [50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
export const books = names.map((name, i) => ({ id: i + 1, name, chapters: counts[i], testament: i < 39 ? 'Antigo Testamento' : 'Novo Testamento' }));
export const route = [
  [41,'Conhecer a vida e o ministério de Jesus.'],[43,'Aprofundar o conhecimento sobre Jesus.'],
  [42,'Compreender a narrativa da vida de Cristo.'],[44,'Conhecer o início da Igreja.'],
  [1,'Compreender a criação e os primeiros acontecimentos bíblicos.'],[2,'Conhecer a libertação de Israel.'],
  [19,'Conhecer orações, louvores e reflexões.'],[20,'Aprender sobre sabedoria e vida cotidiana.'],
  [49,'Compreender ensinamentos fundamentais da fé cristã.'],[45,'Aprofundar conceitos centrais do cristianismo.']
];
export const further = [
  [40,'Ler outro relato da vida e dos ensinamentos de Jesus.'],
  [3,'Conhecer as práticas religiosas de Israel.'],[4,'Acompanhar a caminhada de Israel no deserto.'],
  [5,'Revisitar a aliança e os ensinamentos de Moisés.'],[6,'Conhecer a entrada de Israel na terra prometida.'],
  [7,'Entender o período dos juízes.'],[8,'Conhecer uma história de fidelidade na época dos juízes.'],
  [9,'Acompanhar o início da monarquia em Israel.'],[10,'Conhecer o reinado de Davi.'],
  [11,'Acompanhar Salomão e a divisão do reino.'],[12,'Conhecer a história posterior dos reinos.'],
  [13,'Revisitar a história de Israel e de Davi.'],[14,'Acompanhar os reis de Judá.'],
  [15,'Conhecer o retorno do exílio.'],[16,'Acompanhar a reconstrução de Jerusalém.'],
  [17,'Conhecer uma narrativa judaica na Pérsia.'],[18,'Refletir sobre sofrimento e sabedoria.'],
  [21,'Refletir sobre o sentido da vida.'],[22,'Explorar a poesia de amor bíblica.'],
  [23,'Conhecer os temas de justiça e esperança em Isaías.'],[24,'Acompanhar a mensagem de Jeremias.'],
  [25,'Ler as lamentações sobre Jerusalém.'],[26,'Conhecer as visões de Ezequiel no exílio.'],
  [27,'Explorar narrativas e visões no exílio.'],[28,'Conhecer a linguagem de aliança em Oseias.'],
  [29,'Ler a mensagem de Joel sobre o dia do Senhor.'],[30,'Refletir sobre justiça na mensagem de Amós.'],
  [31,'Conhecer a mensagem de Obadias sobre Edom.'],[32,'Refletir sobre a missão de Jonas.'],
  [33,'Conhecer a mensagem de justiça de Miqueias.'],[34,'Ler a mensagem de Naum sobre Nínive.'],
  [35,'Refletir sobre as perguntas de Habacuque.'],[36,'Conhecer os alertas de Sofonias.'],
  [37,'Acompanhar o chamado à reconstrução em Ageu.'],[38,'Explorar as visões de Zacarias.'],
  [39,'Conhecer a mensagem final da coleção dos profetas menores.'],
  [46,'Conhecer os desafios da comunidade de Corinto.'],[47,'Aprofundar o contexto das cartas aos coríntios.'],
  [48,'Refletir sobre a liberdade na fé.'],[50,'Conhecer os temas de alegria e comunhão em Filipenses.'],
  [51,'Aprofundar os ensinamentos da carta aos Colossenses.'],[52,'Conhecer o cuidado com a comunidade de Tessalônica.'],
  [53,'Continuar a leitura sobre a comunidade de Tessalônica.'],[54,'Ler orientações dirigidas a Timóteo.'],
  [55,'Continuar os ensinamentos dirigidos a Timóteo.'],[56,'Conhecer as orientações dirigidas a Tito.'],
  [57,'Ler a carta pessoal a Filemom.'],[58,'Explorar as relações entre Cristo e as Escrituras anteriores.'],
  [59,'Refletir sobre a aplicação prática da fé.'],[60,'Conhecer o encorajamento da primeira carta de Pedro.'],
  [61,'Ler as advertências da segunda carta de Pedro.'],[62,'Aprofundar os temas de amor e comunhão.'],
  [63,'Ler a segunda carta de João.'],[64,'Conhecer a breve terceira carta de João.'],
  [65,'Ler os alertas da carta de Judas.'],[66,'Explorar as visões e a esperança em Apocalipse.']
];
