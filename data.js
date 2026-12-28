// Catálogo do app. Cada linha:
// id | nome | grupo | músculo | secundários | equipamento | nível | animação | cuidado (j joelho, o ombro, l lombar) | preparação | execução | erro comum
const EX_RAW = `
supino-barra|Supino reto com barra|sup|peito|triceps,ombros|barra|2|bench|o|Deite com os olhos sob a barra, pés firmes e escápulas juntas.|Desça a barra até o meio do peito com cotovelos a cerca de 45° e empurre até estender os braços.|Abrir os cotovelos a 90° ou quicar a barra no peito.
supino-halter|Supino reto com halteres|sup|peito|triceps,ombros|halter|1|benchdb||Sente com os halteres nas coxas e deite levando-os junto ao peito.|Desça até sentir alongar o peito e suba aproximando os halteres sem batê-los.|Descer sem controle e perder o apoio das escápulas.
supino-maquina|Supino na máquina|sup|peito|triceps,ombros|maquina|1|chestpress||Ajuste o banco para as manoplas ficarem na altura do meio do peito.|Empurre à frente sem travar os cotovelos e volte devagar.|Tirar as costas do encosto para ganhar impulso.
flexao|Flexão de braço|sup|peito|triceps,abdomen|corpo|1|pushup||Mãos um pouco além da largura dos ombros, corpo reto da cabeça aos pés.|Desça o peito perto do chão e empurre mantendo o abdômen firme.|Deixar o quadril cair ou subir demais.
supino-inclinado-halter|Supino inclinado com halteres|inc|peito|ombros,triceps|halter|1|incline||Banco entre 30° e 45°, escápulas juntas e pés no chão.|Desça os halteres ao lado do peito alto e suba até quase estender.|Inclinar demais o banco e transformar em treino de ombro.
supino-inclinado-barra|Supino inclinado com barra|inc|peito|ombros,triceps|barra|2|inclinebar|o|Banco a 30°, pegada pouco maior que os ombros.|Desça a barra até a parte alta do peito e empurre para cima.|Descer a barra no pescoço.
flexao-declinada|Flexão com pés elevados|inc|peito|ombros,triceps|corpo|2|pushupdec|o|Apoie os pés em um banco ou sofá firme.|Desça com o corpo reto e empurre o chão até estender os braços.|Arquear a lombar ao subir.
crucifixo-maquina|Voador (peck deck)|fly|peito|ombros|maquina|1|pecdeck||Ajuste o banco para os cotovelos ficarem na altura dos ombros.|Junte os braços à frente contraindo o peito e abra devagar.|Abrir além do limite confortável do ombro.
crossover|Crossover na polia|fly|peito|ombros|polia|2|crossover||Polias altas, um pé à frente e tronco levemente inclinado.|Traga as mãos para baixo e à frente em arco, com cotovelos semiflexionados.|Dobrar os cotovelos e virar um supino.
crucifixo-halter|Crucifixo com halteres|fly|peito|ombros|halter|2|flydb|o|Deitado, halteres acima do peito e cotovelos levemente dobrados.|Abra os braços em arco até a linha do peito e feche contraindo.|Usar carga alta e descer além da linha do corpo.
desenvolvimento-halter|Desenvolvimento com halteres|press|ombros|triceps|halter|1|press|o|Sentado com apoio, halteres na altura das orelhas.|Empurre para cima sem arquear as costas e volte com controle.|Projetar a lombar à frente para subir a carga.
desenvolvimento-barra|Desenvolvimento militar em pé|press|ombros|triceps,abdomen|barra|3|pressbar|ol|Barra na clavícula, glúteos e abdômen contraídos.|Empurre a barra em linha reta e passe a cabeça para a frente no topo.|Inclinar o tronco para trás.
desenvolvimento-maquina|Desenvolvimento na máquina|press|ombros|triceps|maquina|1|pressm||Banco ajustado com as manoplas na altura dos ombros.|Empurre até quase estender e volte até a altura das orelhas.|Encolher os ombros durante o movimento.
flexao-pike|Flexão pike|press|ombros|triceps|corpo|2|pike|o|Quadril alto, corpo em V invertido, mãos na largura dos ombros.|Leve o topo da cabeça em direção ao chão e empurre de volta.|Transformar em flexão comum baixando o quadril.
elevacao-lateral|Elevação lateral|lat|ombros|trapezio|halter|1|lateral||Em pé, halteres ao lado do corpo, cotovelos semiflexionados.|Eleve até a altura dos ombros e desça em dois a três segundos.|Balançar o tronco para jogar o peso.
elevacao-lateral-polia|Elevação lateral na polia|lat|ombros|trapezio|polia|2|lateralcable||Polia baixa, cabo passando à frente do corpo.|Eleve o braço até a linha do ombro mantendo tensão constante.|Subir com o trapézio em vez do ombro.
elevacao-frontal|Elevação frontal|lat|ombros|peito|halter|1|frontraise||Em pé, halteres à frente das coxas.|Eleve à frente até a altura dos ombros e desça devagar.|Inclinar o corpo para trás.
elevacao-y|Elevação em Y no chão|lat|ombros|trapezio|corpo|1|superman||Deitado de barriga para baixo, braços em Y.|Eleve os braços com os polegares para cima e segure um segundo.|Levantar o tronco em vez dos braços.
crucifixo-inverso|Crucifixo inverso na máquina|rear|ombros|costas|maquina|1|reardelt||De frente para o encosto, manoplas na altura dos ombros.|Abra os braços para trás levando os cotovelos para fora.|Juntar demais as escápulas e usar só as costas.
crucifixo-inverso-halter|Crucifixo inverso com halteres|rear|ombros|costas|halter|1|bentfly|l|Tronco inclinado à frente, coluna neutra.|Abra os braços até a linha dos ombros e volte devagar.|Subir o tronco junto com o peso.
face-pull|Face pull|rear|ombros|trapezio,costas|polia|1|facepull||Polia na altura do rosto com corda.|Puxe em direção à testa abrindo os cotovelos e girando as mãos para trás.|Usar carga alta e puxar com a lombar.
triceps-corda|Tríceps na polia com corda|tri|triceps||polia|1|pushdown||Cotovelos colados ao corpo, tronco firme.|Estenda os braços abrindo a corda no final e suba até 90°.|Deixar os cotovelos irem para a frente.
triceps-testa|Tríceps testa|tri|triceps||barra|2|skull||Deitado, barra acima do peito, cotovelos apontando para cima.|Dobre só os cotovelos levando a barra à testa e estenda.|Abrir os cotovelos para os lados.
triceps-frances|Tríceps francês com halter|tri|triceps||halter|1|overhead|o|Halter acima da cabeça com as duas mãos.|Desça atrás da cabeça e estenda sem mover os cotovelos.|Arquear a lombar.
triceps-coice|Tríceps coice|tri|triceps||halter|1|kickback||Tronco inclinado, braço paralelo ao chão.|Estenda o cotovelo até o braço ficar reto e volte.|Balançar o braço inteiro.
triceps-banco|Mergulho no banco|tri|triceps|peito,ombros|corpo|1|benchdip|o|Mãos na borda do banco, quadril próximo dele.|Desça até os cotovelos chegarem perto de 90° e empurre.|Afastar o quadril e forçar o ombro.
paralelas|Mergulho nas paralelas|tri|triceps|peito,ombros|fixa|3|dip|o|Corpo suspenso com os braços estendidos.|Desça até os cotovelos chegarem a 90° e suba com controle.|Descer demais com os ombros caídos à frente.
flexao-fechada|Flexão fechada|tri|triceps|peito|corpo|2|pushup||Mãos abaixo dos ombros, corpo reto.|Desça com os cotovelos rentes ao corpo e empurre.|Abrir os cotovelos.
puxada-frente|Puxada alta pela frente|pux|costas|biceps|maquina|1|pulldown||Coxas presas, pegada além da largura dos ombros.|Puxe a barra até a parte alta do peito levando os cotovelos para baixo.|Puxar atrás da nuca ou jogar o tronco.
puxada-triangulo|Puxada com triângulo|pux|costas|biceps|polia|1|pulldownclose||Pegada neutra fechada, peito aberto.|Puxe até a parte alta do peito e volte alongando as costas.|Encurtar o movimento no topo.
barra-fixa|Barra fixa|pux|costas|biceps,abdomen|fixa|3|pullup||Pendure-se com pegada pouco maior que os ombros.|Suba até o queixo passar da barra e desça por completo.|Balançar as pernas para subir.
pulldown-reto|Pulldown com braços retos|pux|costas|triceps|polia|2|straightpull||Em pé, tronco levemente inclinado, braços quase retos.|Leve a barra até as coxas contraindo as costas.|Dobrar os cotovelos e usar o tríceps.
pullover-halter|Pullover com halter|pux|costas|peito|halter|2|pullover|o|Deitado, halter acima do peito com as duas mãos.|Leve o halter para trás da cabeça e volte com os braços quase retos.|Descer além do conforto do ombro.
superman|Superman|pux|costas|lombar,gluteos|corpo|1|superman||Deitado de barriga para baixo, braços à frente.|Eleve braços e pernas, segure dois segundos e desça.|Jogar a cabeça para trás.
remada-curvada|Remada curvada com barra|rem|costas|biceps,lombar|barra|2|bentrow|l|Tronco inclinado, coluna neutra e joelhos levemente dobrados.|Puxe a barra até o abdômen e desça controlando.|Arredondar as costas.
remada-baixa|Remada baixa na polia|rem|costas|biceps|polia|1|cablerow||Sentado, joelhos levemente dobrados, tronco ereto.|Puxe até o abdômen juntando as escápulas e volte alongando.|Balançar o tronco para a frente e para trás.
remada-maquina|Remada na máquina|rem|costas|biceps|maquina|1|machinerow||Peito apoiado, manoplas na altura do abdômen.|Puxe os cotovelos para trás e segure um instante.|Tirar o peito do apoio.
remada-unilateral|Remada unilateral com halter|rem|costas|biceps|halter|1|onerow||Uma mão apoiada no banco, coluna neutra.|Puxe o halter em direção ao quadril e desça alongando.|Girar o tronco para subir a carga.
remada-invertida|Remada invertida|rem|costas|biceps,abdomen|corpo|2|invrow||Deite sob uma barra baixa ou mesa bem firme, corpo reto.|Puxe o peito até a barra e desça devagar.|Deixar o quadril cair.
remada-mochila|Remada com mochila|rem|costas|biceps|corpo|1|bentrow|l|Encha uma mochila, incline o tronco com a coluna neutra.|Puxe a mochila até o abdômen e desça controlando.|Arredondar as costas.
rosca-direta|Rosca direta com barra|bic|biceps|antebraco|barra|1|curlbar||Em pé, cotovelos ao lado do corpo.|Suba a barra sem mover os cotovelos e desça por completo.|Balançar o tronco.
rosca-alternada|Rosca alternada com halteres|bic|biceps|antebraco|halter|1|curl||Em pé, palmas voltadas para a frente ao subir.|Suba um braço por vez e controle a descida.|Levar os cotovelos à frente.
rosca-martelo|Rosca martelo|bic|biceps|antebraco|halter|1|curl||Halteres com pegada neutra, polegares para cima.|Suba até perto do ombro sem girar o punho.|Usar impulso do quadril.
rosca-scott|Rosca Scott na máquina|bic|biceps||maquina|1|preacher||Axilas encaixadas no topo do apoio.|Suba contraindo e desça até quase estender.|Soltar o peso no fim da descida.
rosca-polia|Rosca na polia|bic|biceps|antebraco|polia|1|curlcable||Polia baixa, cotovelos fixos ao lado do corpo.|Suba até contrair o bíceps e volte devagar.|Dar passos para trás e balançar.
rosca-toalha|Rosca com toalha e resistência da perna|bic|biceps||corpo|1|curl||Passe uma toalha sob o pé e segure as pontas.|Puxe para cima enquanto a perna oferece resistência.|Fazer rápido, sem resistência constante.
agachamento-livre|Agachamento livre|squat|quadriceps|gluteos,posterior|barra|3|squat|jl|Barra apoiada no trapézio, pés na largura dos ombros.|Desça levando o quadril para trás e para baixo, joelhos na direção dos pés.|Deixar os joelhos caírem para dentro.
agachamento-smith|Agachamento no Smith|squat|quadriceps|gluteos|maquina|1|squat|j|Pés um pouco à frente da barra.|Desça até as coxas ficarem paralelas ao chão e suba empurrando o chão.|Tirar os calcanhares do chão.
agachamento-goblet|Agachamento goblet|squat|quadriceps|gluteos,abdomen|halter|1|goblet|j|Segure um halter junto ao peito.|Agache mantendo o peito aberto e suba pelos calcanhares.|Curvar o tronco à frente.
agachamento-corpo|Agachamento sem carga|squat|quadriceps|gluteos|corpo|1|airsquat||Pés na largura dos ombros, braços à frente.|Desça como se fosse sentar em uma cadeira e suba.|Tirar os calcanhares do chão.
leg-press|Leg press 45°|legp|quadriceps|gluteos,posterior|maquina|1|legpress|j|Costas e quadril apoiados, pés na largura dos ombros.|Desça até cerca de 90° nos joelhos e empurre sem travá-los.|Descer tanto que o quadril sai do banco.
hack|Agachamento hack|legp|quadriceps|gluteos|maquina|2|hack|j|Costas inteiras no apoio, pés à frente.|Desça com controle até a coxa ficar paralela e suba.|Juntar os joelhos na subida.
afundo-halter|Afundo com halteres|lunge|quadriceps|gluteos,posterior|halter|2|lungedb|j|Um pé à frente e outro atrás, tronco ereto.|Desça até o joelho de trás quase tocar o chão e suba.|Dar passo curto e forçar o joelho.
bulgaro|Agachamento búlgaro|lunge|quadriceps|gluteos,posterior|halter|2|bulgarian|j|Pé de trás apoiado no banco.|Desça na vertical e empurre com a perna da frente.|Empurrar com a perna de trás.
afundo|Afundo sem carga|lunge|quadriceps|gluteos,posterior|corpo|1|lunge|j|Passo largo à frente, tronco ereto.|Desça os dois joelhos até perto de 90° e suba.|Desabar o tronco à frente.
cadeira-extensora|Cadeira extensora|quad|quadriceps||maquina|1|legext|j|Joelho alinhado ao eixo da máquina.|Estenda as pernas, segure um segundo e desça devagar.|Usar impulso e soltar o peso.
cadeira-parede|Cadeirinha na parede|quad|quadriceps|gluteos|corpo|1|wallsit|j|Costas na parede, joelhos a 90°.|Segure a posição respirando normalmente. Cada repetição vale um segundo.|Apoiar as mãos nas coxas.
extensora-sissy|Agachamento com calcanhar elevado|quad|quadriceps||halter|2|goblet|j|Calcanhares sobre anilhas, halter junto ao peito.|Desça com o tronco bem ereto e suba.|Descer rápido demais.
stiff|Stiff com barra|hinge|posterior|gluteos,lombar|barra|2|rdl|l|Em pé, barra junto às coxas, joelhos semiflexionados.|Leve o quadril para trás descendo a barra rente às pernas e volte.|Arredondar a coluna.
stiff-halter|Stiff com halteres|hinge|posterior|gluteos,lombar|halter|1|rdldb|l|Halteres à frente das coxas, coluna neutra.|Empurre o quadril para trás até alongar o posterior e volte.|Dobrar demais os joelhos.
terra|Levantamento terra|hinge|posterior|gluteos,costas,lombar|barra|3|deadlift|l|Barra sobre o meio dos pés, costas firmes e braços retos.|Empurre o chão e suba quadril e ombros juntos.|Puxar com as costas arredondadas.
bom-dia|Bom-dia sem carga|hinge|posterior|gluteos,lombar|corpo|1|goodmorning||Mãos na cabeça, joelhos levemente dobrados.|Incline o tronco levando o quadril para trás e volte.|Curvar as costas.
mesa-flexora|Mesa flexora|ham|posterior|panturrilha|maquina|1|legcurl||Deitado, apoio logo acima dos calcanhares.|Flexione os joelhos até perto de 90° e desça devagar.|Levantar o quadril do banco.
cadeira-flexora|Cadeira flexora|ham|posterior||maquina|1|seatedcurl||Sentado, coxas presas e joelhos no eixo.|Leve os calcanhares para baixo do banco e volte controlando.|Deixar o peso bater.
flexora-halter|Flexora deitada com halter|ham|posterior||halter|2|legcurl||Deitado, segure o halter entre os pés.|Flexione os joelhos com controle e volte.|Usar carga que escapa dos pés.
flexora-deslizante|Flexora deslizante no chão|ham|posterior|gluteos|corpo|2|bridge||Deitado, calcanhares sobre uma toalha, quadril elevado.|Deslize os pés para longe e puxe de volta.|Deixar o quadril cair.
hip-thrust|Elevação pélvica com barra|glu|gluteos|posterior|barra|2|hipthrust||Escápulas apoiadas no banco, barra sobre o quadril com proteção.|Suba o quadril até alinhar com o tronco e segure um segundo.|Hiperestender a lombar no topo.
gluteo-polia|Coice na polia|glu|gluteos|posterior|polia|1|glutekick||Tornozeleira na polia baixa, tronco levemente inclinado.|Leve a perna para trás contraindo o glúteo.|Arquear a lombar para subir mais.
abdutora|Cadeira abdutora|glu|gluteos||maquina|1|abductor||Costas apoiadas, joelhos nas almofadas.|Abra as pernas, segure um segundo e volte devagar.|Soltar o peso na volta.
elevacao-pelvica-halter|Elevação pélvica com halter|glu|gluteos|posterior|halter|1|hipthrust||Escápulas no banco, halter sobre o quadril.|Suba contraindo os glúteos e desça com controle.|Empurrar com a ponta dos pés.
ponte|Ponte de glúteos|glu|gluteos|posterior|corpo|1|bridge||Deitado, pés no chão próximos ao quadril.|Eleve o quadril contraindo os glúteos e desça.|Subir usando a lombar.
adutora|Cadeira adutora|add|quadriceps|gluteos|maquina|1|adductor||Almofadas na parte interna das coxas.|Feche as pernas contraindo e abra devagar.|Abrir além do conforto.
panturrilha-pe|Panturrilha em pé|calf|panturrilha||maquina|1|calf||Ponta dos pés na borda do apoio.|Suba ao máximo, segure um segundo e desça alongando.|Fazer repetições curtas e rápidas.
panturrilha-halter|Panturrilha com halteres|calf|panturrilha||halter|1|calfdb||Em pé em um degrau, halteres nas mãos.|Suba na ponta dos pés e desça alongando.|Dobrar os joelhos.
panturrilha-uni|Panturrilha unilateral|calf|panturrilha||corpo|1|calf||Apoie uma mão na parede e fique em um pé só.|Suba ao máximo e desça devagar.|Perder o equilíbrio por falta de apoio.
prancha|Prancha|core|abdomen|lombar,ombros|corpo|1|plank||Antebraços no chão, corpo alinhado.|Contraia abdômen e glúteos e segure. Cada repetição vale um segundo.|Deixar o quadril cair.
abdominal|Abdominal curto|core|abdomen||corpo|1|crunch||Deitado, joelhos dobrados, mãos ao lado da cabeça.|Tire as escápulas do chão soltando o ar e desça.|Puxar o pescoço com as mãos.
abdominal-polia|Abdominal na polia|core|abdomen||polia|2|cablecrunch||Ajoelhado, corda ao lado da cabeça.|Enrole o tronco levando os cotovelos em direção às coxas.|Mover só o quadril.
elevacao-pernas|Elevação de pernas no chão|core|abdomen||corpo|1|legraise|l|Deitado, mãos sob o quadril.|Eleve as pernas até a vertical e desça sem tocar o chão.|Tirar a lombar do chão.
elevacao-pernas-barra|Elevação de pernas na barra|core|abdomen|antebraco|fixa|3|hangraise||Pendurado na barra, corpo parado.|Eleve as pernas até a altura do quadril e desça devagar.|Balançar o corpo.
bicicleta|Abdominal bicicleta|core|abdomen||corpo|1|bicycle||Deitado, mãos na cabeça e pernas elevadas.|Leve cotovelo e joelho opostos um ao outro, alternando.|Fazer rápido sem girar o tronco.
extensao-lombar|Extensão lombar no banco|low|lombar|gluteos,posterior|maquina|1|backext||Quadril no apoio, corpo reto.|Desça o tronco com a coluna neutra e suba até alinhar.|Subir além da linha do corpo.
encolhimento|Encolhimento com halteres|trap|trapezio||halter|1|shrug||Em pé, halteres ao lado do corpo.|Eleve os ombros em direção às orelhas e segure um segundo.|Girar os ombros.
remada-alta|Remada alta na polia|trap|trapezio|ombros|polia|2|uprow|o|Barra na polia baixa, mãos na largura dos ombros.|Puxe até a altura do peito com os cotovelos à frente das mãos.|Subir acima da linha dos ombros.
rosca-punho|Rosca de punho|fore|antebraco||halter|1|wrist||Antebraços apoiados nas coxas, palmas para cima.|Flexione os punhos e desça alongando.|Mover o antebraço inteiro.
esteira|Corrida ou caminhada na esteira|cardio|cardio|quadriceps,panturrilha|maquina|1|run|j|Comece caminhando por três minutos.|Mantenha um ritmo em que ainda consiga falar frases curtas.|Segurar nas barras o tempo todo.
bike|Bicicleta ergométrica|cardio|cardio|quadriceps|maquina|1|bike||Banco na altura do quadril.|Pedale com cadência constante.|Banco baixo demais, que sobrecarrega o joelho.
polichinelo|Polichinelo|cardio|cardio|ombros,panturrilha|corpo|1|jack|j|Em pé, pés juntos.|Salte abrindo pernas e braços e volte.|Aterrissar com os joelhos travados.
burpee|Burpee|cardio|cardio|peito,quadriceps|corpo|3|burpee|jol|Em pé, espaço livre à frente.|Agache, apoie as mãos, jogue os pés para trás, volte e salte.|Deixar a lombar cair na prancha.
escalador|Escalador|cardio|cardio|abdomen,ombros|corpo|1|climber||Posição de prancha alta.|Leve os joelhos ao peito alternando em ritmo constante.|Subir o quadril.
caminhada|Caminhada rápida|cardio|cardio|panturrilha|corpo|1|run||Tênis confortável e postura ereta.|Caminhe em ritmo que acelere a respiração.|Passadas longas demais.
`;
const EXS = EX_RAW.trim().split('\n').map(l => {
  const [id, n, g, m, s, eq, lv, an, ca, pre, exe, err] = l.split('|');
  return { id, n, g, m, s: s ? s.split(',') : [], eq, lv: +lv, an, ca, pre, exe, err };
});
const MUS = { peito: 'Peito', costas: 'Costas', ombros: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', quadriceps: 'Quadríceps', posterior: 'Posterior de coxa', gluteos: 'Glúteos', panturrilha: 'Panturrilha', abdomen: 'Abdômen', lombar: 'Lombar', trapezio: 'Trapézio', antebraco: 'Antebraço', cardio: 'Cardio' };
const EQ = { barra: 'Barra', halter: 'Halteres', maquina: 'Máquina', polia: 'Polia', corpo: 'Peso do corpo', fixa: 'Barra fixa e paralelas' };
const ENV = { academia: ['maquina', 'barra', 'polia', 'halter', 'corpo', 'fixa'], halteres: ['halter', 'corpo'], corpo: ['corpo'] };
// Exercícios medidos em segundos ou minutos, sem carga
const TIMED = { prancha: 's', 'cadeira-parede': 's', esteira: 'min', bike: 'min', caminhada: 'min', polichinelo: 's', escalador: 's' };
const COMPOUND = ['sup', 'inc', 'press', 'pux', 'rem', 'squat', 'legp', 'lunge', 'hinge'];
const LOWER = ['squat', 'legp', 'lunge', 'quad', 'hinge', 'ham', 'glu', 'add', 'calf'];

// Modelos de dia: ordem importa, os primeiros são os mais importantes
const DAYS = {
  fullA: ['Corpo inteiro A', 'squat sup rem hinge press core bic tri calf'],
  fullB: ['Corpo inteiro B', 'hinge pux inc legp lat glu core tri bic'],
  fullC: ['Corpo inteiro C', 'legp rem sup ham press glu core bic calf'],
  upA: ['Superiores A', 'sup rem press pux lat tri bic rear core'],
  upB: ['Superiores B', 'pux inc rem fly lat bic tri rear trap'],
  lowA: ['Inferiores A', 'squat hinge legp ham glu calf core quad'],
  lowB: ['Inferiores B', 'glu hinge lunge quad ham calf core add'],
  push: ['Empurrar: peito, ombro e tríceps', 'sup press inc lat tri fly tri core'],
  pull: ['Puxar: costas e bíceps', 'pux rem rear bic rem bic trap core'],
  legs: ['Pernas', 'squat hinge legp ham quad calf glu core'],
  chestTri: ['Peito e tríceps', 'sup inc tri fly tri sup core tri'],
  backBi: ['Costas e bíceps', 'pux rem bic rem bic pux low core'],
  shoulders: ['Ombros e trapézio', 'press lat rear trap lat press core fore'],
  arms: ['Braços e abdômen', 'bic tri bic tri core fore core tri'],
  chest: ['Peito', 'sup inc fly sup fly core'],
  back: ['Costas', 'pux rem pux rem low trap'],
  gluteA: ['Glúteos e posterior', 'glu hinge glu ham lunge glu core calf'],
  gluteB: ['Glúteos e quadríceps', 'squat glu legp glu quad calf add core']
};
const SPLITS = [
  { id: 'full', n: 'Corpo inteiro', d: ['fullA', 'fullB', 'fullC'], days: [1, 2, 3], lv: [1, 2, 3], f: '2 a 3 vezes', why: 'Cada músculo recebe estímulo em todos os treinos. É a forma mais eficiente de treinar poucos dias.' },
  { id: 'ul', n: 'Superior e inferior', d: ['upA', 'lowA', 'upB', 'lowB'], days: [4, 2], lv: [1, 2, 3], f: '2 vezes', why: 'Alterna parte de cima e de baixo. Dá boa frequência e um dia de descanso para cada região.' },
  { id: 'ppl', n: 'ABC: empurrar, puxar e pernas', d: ['push', 'pull', 'legs'], days: [3, 6], lv: [2, 3, 1], f: '1 vez (2 vezes com 6 dias)', why: 'Agrupa músculos que trabalham juntos. Fica muito forte com 6 dias, repetindo o ciclo.' },
  { id: 'ulppl', n: 'Superior e inferior + ABC', d: ['upA', 'lowA', 'push', 'pull', 'legs'], days: [5], lv: [2, 3, 1], f: '2 vezes', why: 'Combina os dois modelos para chegar perto de dois estímulos por músculo em 5 dias.' },
  { id: 'abcd', n: 'ABCD', d: ['chestTri', 'backBi', 'legs', 'shoulders'], days: [4], lv: [2, 3], f: '1 vez', why: 'Divisão clássica de academia, com mais exercícios por músculo em cada dia.' },
  { id: 'abcde', n: 'ABCDE', d: ['chest', 'back', 'legs', 'shoulders', 'arms'], days: [5], lv: [3], f: '1 vez', why: 'Um grupo por dia com volume alto. Funciona melhor para quem já treina há anos.' },
  { id: 'glute', n: 'Foco em glúteos e pernas', d: ['gluteA', 'upA', 'gluteB', 'upB', 'lowB'], days: [3, 4, 5], lv: [1, 2, 3], f: 'Glúteos 2 a 3 vezes', why: 'Prioriza glúteos e pernas sem abandonar a parte de cima.' }
];
const GOALS = { massa: 'Ganhar músculo', perder: 'Perder gordura', forca: 'Ficar mais forte', saude: 'Saúde e disposição' };
const LEVELS = { 1: 'Iniciante', 2: 'Intermediário', 3: 'Avançado' };
const PLACES = { academia: 'Academia completa', halteres: 'Halteres em casa', corpo: 'Só o peso do corpo' };
const WD = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
