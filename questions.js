// Banco de dados de perguntas do quiz The Walking Dead
const QUESTIONS = [
    {
        question: "Depois de ser aprisionado em um navio, participar de um motim e roubar um barco de fuga, Daryl Dixon vai parar em uma praia em qual região europeia?",
        options: ["Normandia", "Bretanha", "Provença", "Catalunha"],
        correct: 0
    },
    {
        question: "Eugene descobre a Commonwealth em sua busca para encontrar qual mulher?",
        options: ["Stephanie", "Rosita", "Maggie", "Carol"],
        correct: 0
    },
    {
        question: "O Santuário, que era a sede dos Salvadores, estava localizado em qual instalação abandonada?",
        options: ["uma fábrica", "um hospital", "uma escola", "um shopping"],
        correct: 0
    },
    {
        question: "Onde Terminus estava localizado?",
        options: ["Em um antigo pátio ferroviário", "Em um hospital", "Em uma prisão", "Em uma fazenda"],
        correct: 0
    },
    {
        question: "O que era Woodbury, originalmente?",
        options: ["Uma pequena cidade da Geórgia", "Uma base militar", "Um hospital", "Uma universidade"],
        correct: 0
    },
    {
        question: "O que significa CDC e onde estava localizado em 'The Walking Dead'?",
        options: ["Centers for Disease Control, Atlanta", "Central Data Center, Washington", "Crisis Defense Command, Virginia", "Civilian Defense Corps, Georgia"],
        correct: 0
    },
    {
        question: "Onde estava localizado o campo de prisão?",
        options: ["Oeste da Geórgia", "Norte da Geórgia", "Sul da Geórgia", "Leste da Geórgia"],
        correct: 0
    },
    {
        question: "Para o grupo de Rick, a Fazenda da Família Greene serviu como base para qual atividade?",
        options: ["A busca por Sophia", "A busca por suprimentos", "O treinamento militar", "A construção de defesas"],
        correct: 0
    },
    {
        question: "Em torno do que o Reino foi construído?",
        options: ["Uma escola", "Um hospital", "Uma igreja", "Um teatro"],
        correct: 0
    },
    {
        question: "Alexandria foi construída pela primeira vez como uma comunidade planejada nos subúrbios de qual grande cidade?",
        options: ["Washington, D.C.", "Atlanta", "Richmond", "Baltimore"],
        correct: 0
    },
    {
        question: "Em qual estado estava localizado o Hilltop?",
        options: ["Virgínia", "Geórgia", "Carolina do Norte", "Tennessee"],
        correct: 0
    },
    {
        question: "Enquanto o grupo procurava por Sophia, quem disse: 'Eu sou o único zen por aqui? Bom Deus!'?",
        options: ["Daryl", "Shane", "Dale", "Glenn"],
        correct: 0
    },
    {
        question: "Em um flashback na primeira temporada de 'Daryl Dixon', quem diz a Daryl, pelo rádio, que alguém misterioso voltou?",
        options: ["Carol", "Rick", "Michonne", "Maggie"],
        correct: 0
    },
    {
        question: "Onde se passa a primeira temporada de 'Dead City'?",
        options: ["Nova York", "Los Angeles", "Chicago", "Miami"],
        correct: 0
    },
    {
        question: "Quem descobre um irmão morando na Commonwealth?",
        options: ["Yumiko", "Eugene", "Princess", "Ezekiel"],
        correct: 0
    },
    {
        question: "Quem eram os líderes de Terminus?",
        options: ["Gareth e sua mãe Mary", "Alex e Gareth", "Mary e Martin", "Gareth e Alex"],
        correct: 0
    },
    {
        question: "Quantas pessoas estavam morando no CDC quando o grupo de Rick entrou?",
        options: ["1", "2", "3", "0"],
        correct: 0
    },
    {
        question: "Quem aparece a cavalo para levar Lori para a Fazenda da Família Greene depois que Carl é baleado?",
        options: ["Maggie", "Beth", "Hershel", "Glenn"],
        correct: 0
    },
    {
        question: "Como as pessoas são tipicamente designadas para empregos na Commonwealth?",
        options: ["Com base em seu emprego anterior antes do apocalipse", "Por sorteio", "Por habilidades de combate", "Por idade"],
        correct: 0
    },
    {
        question: "Quem, durante uma missão de suprimentos, foi o primeiro membro do grupo de Rick a ouvir uma transmissão embaralhada no rádio do carro mencionando Terminus?",
        options: ["Daryl", "Glenn", "Michonne", "Carl"],
        correct: 0
    },
    {
        question: "Quantas pessoas MAIS havia em Woodbury do que no campo de prisão de Rick no início da 3ª temporada?",
        options: ["55-65 mais", "30-40 mais", "70-80 mais", "20-30 mais"],
        correct: 0
    },
    {
        question: "Quem é o Governador da Commonwealth?",
        options: ["Pamela Milton", "Mercer", "Hornsby", "Sebastian"],
        correct: 0
    },
    {
        question: "Terminus atraiu pessoas para sua comunidade postando placas que diziam: 'Terminus, comunidade para todos, ____ para todos. Aqueles que chegam sobrevivem.' Qual palavra está faltando no espaço em branco?",
        options: ["santuário", "segurança", "esperança", "liberdade"],
        correct: 0
    },
    {
        question: "Como Woodbury chama Philip Blake, o homem encarregado?",
        options: ["O Governador", "O Líder", "O Comandante", "O Chefe"],
        correct: 0
    },
    {
        question: "Qual era o nome do computador principal do CDC?",
        options: ["Vi", "ARIA", "HAL", "SARAH"],
        correct: 0
    },
    {
        question: "Sem contar os flashbacks, quantos episódios de 'The Walking Dead' acontecem pelo menos parcialmente na Fazenda da Família Greene?",
        options: ["12", "10", "14", "8"],
        correct: 0
    },
    {
        question: "Onde as mulheres de Oceanside viviam antes de se mudarem para Oceanside?",
        options: ["Hallowbrant Outreach Recovery Facility", "Grady Memorial Hospital", "Terminus", "Woodbury"],
        correct: 0
    },
    {
        question: "Quem Deanna encarregou de recrutar novos membros para a Zona Segura de Alexandria?",
        options: ["Aaron e Eric", "Rick e Daryl", "Abraham e Rosita", "Glenn e Maggie"],
        correct: 0
    },
    {
        question: "Quem foi o líder original da Colônia Hilltop?",
        options: ["Gregory", "Jesus", "Maggie", "Simon"],
        correct: 0
    },
    {
        question: "Após a queda da fazenda, quem declarou: 'Isso não é mais uma democracia'?",
        options: ["Rick Grimes", "Shane Walsh", "Daryl Dixon", "Dale Horvath"],
        correct: 0
    },
    {
        question: "Antes da chegada de Andrea e Michonne, há quanto tempo as paredes de Woodbury haviam sido violadas?",
        options: ["Mais de um mês", "Uma semana", "Dois meses", "Nunca foram violadas"],
        correct: 0
    },
    {
        question: "Qual é o nome da freira que Daryl encontra, que cuida de seus ferimentos e pede que ele o ajude em uma missão especial?",
        options: ["Isabelle", "Marie", "Catherine", "Anne"],
        correct: 0
    },
    {
        question: "A julgar pelo seu nome, onde podemos assumir que o principal vilão da primeira temporada de 'Dead City' nasceu?",
        options: ["Croácia", "Sérvia", "Bósnia", "Montenegro"],
        correct: 0
    },
    {
        question: "No episódio 2, Rick é emboscado por walkers ao entrar em Atlanta. Ele consegue se trancar em um tanque de guerra abandonado. Quem ajuda Rick a escapar da horda de walkers?",
        options: ["Glenn", "Andrea", "Shane", "Merle"],
        correct: 0
    },
    {
        question: "Em 'What Lies Ahead', o que Rick e Daryl fazem com o Walker que encontram na floresta depois que Daryl atira nele?",
        options: ["Eles o abrem para ver o que ele comeu", "Eles o deixam lá", "Eles o queimam", "Eles o enterram"],
        correct: 0
    },
    {
        question: "Quem é o pai de Hershel Rhee?",
        options: ["Glenn", "Negan", "Daryl", "Padre Gabriel"],
        correct: 0
    },
    {
        question: "Quem é a mãe de Hershel Rhee?",
        options: ["Maggie", "Beth", "Rosita", "Carol"],
        correct: 0
    },
    {
        question: "Em homenagem a quem Hershel é nomeado?",
        options: ["Seu avô", "Seu tio por parte de pai", "Seu pai", "Seu tio por parte de mãe"],
        correct: 0
    },
    {
        question: "Como Hershel faz sua primeira aparição em 'The Walking Dead'?",
        options: ["Em uma foto de ultrassom", "Com um ano de idade", "Como um bebê recém-nascido", "Com três anos de idade"],
        correct: 0
    },
    {
        question: "A mãe de Hershel deixa Hilltop para ajudar Georgie a estabelecer comunidades e leva Hershel com ela. Mas quando a comunidade no Tennessee cai, para onde a mãe de Hershel o leva para 'relaxar'?",
        options: ["A casa de praia de sua avó", "Disney World", "A fazenda onde ela cresceu na Geórgia", "Big Sky Ski Resort"],
        correct: 0
    },
    {
        question: "Quantos anos Hershel tem quando seu personagem finalmente retorna a 'The Walking Dead' na 10ª temporada?",
        options: ["9", "4", "2", "16"],
        correct: 0
    },
    {
        question: "No final da 1ª temporada de 'Dead City', quantos atores diferentes interpretaram Hershel Rhee?",
        options: ["Quatro", "Um", "Dois", "Três"],
        correct: 0
    },
    {
        question: "Qual das seguintes opções NÃO é o nome de um dos amigos de Hershel na série original 'The Walking Dead'?",
        options: ["Jocelyn", "RJ", "Grace", "Judith"],
        correct: 0
    },
    {
        question: "Por que Hershel Rhee desaparece de casa na primeira temporada de 'Dead City'?",
        options: ["Ele é sequestrado", "Ele foge com uma garota de uma comunidade rival", "Ele foge para se juntar ao Exército da Commonwealth", "Ele sai em busca de Daryl"],
        correct: 0
    },
    {
        question: "Que presente Negan deixa para Hershel no final da primeira temporada de 'Dead City'?",
        options: ["Um boné de beisebol", "Uma faca", "Um taco de beisebol", "O livro 'A Ilha do Tesouro'"],
        correct: 0
    },
    {
        question: "Em 'Bloodletting', o caçador leva Rick, Shane e Carl para uma fazenda próxima onde eles encontram outro grupo de sobreviventes. Qual é o nome do caçador que atirou em Carl?",
        options: ["Otis", "Randall", "Dave", "Tony"],
        correct: 0
    },
    {
        question: "Qual personagem é baleado no episódio 1?",
        options: ["Rick", "Carl", "Shane", "Lori"],
        correct: 0
    },
    {
        question: "Rick procura sua casa por sua família. Sua esposa e filho se foram, mas eles levaram roupas e os álbuns de fotos da família. Ele descobre de um homem chamado Morgan que a maioria das pessoas fugiu para uma zona segura. Onde está localizada a zona segura?",
        options: ["Atlanta", "Chicago", "Buford", "Las Vegas"],
        correct: 0
    },
    {
        question: "No episódio 2, o grupo se reúne no telhado e percebe que a loja está cercada por walkers. O grupo escapa depois que Rick e Glenn adquirem uma van e um carro esportivo. Glenn atrai os walkers com o alarme do carro enquanto Rick resgata o grupo. Qual membro do grupo é deixado para trás?",
        options: ["Merle", "Glenn", "Andrea", "T-Dog"],
        correct: 0
    },
    {
        question: "O grupo retorna ao acampamento onde Rick se reencontra com Lori e Carl. Depois de uma noite de descanso, Rick decide voltar para a cidade para resgatar Merle. Quem se oferece para voltar para a cidade com Rick?",
        options: ["Daryl, Glenn, T-Dog", "Dale, Ed, T-Dog", "Daryl, Andrea, Jim", "Shane, Daryl, Amy"],
        correct: 0
    },
    {
        question: "As mulheres lavam roupas no lago localizado perto do acampamento. O marido de Carol fica bravo com ela e a ameaça. Quando Carol tenta acalmar Ed, ele a esbofeteia. Quem impede o ataque a Carol?",
        options: ["Shane", "Andrea", "Dale", "Jacqui"],
        correct: 0
    },
    {
        question: "De volta à cidade, o grupo é atacado por outros sobreviventes depois da sacola de armas. Durante a confusão, qual membro é levado pelos outros sobreviventes?",
        options: ["Glenn", "Rick", "Daryl", "T-Dog"],
        correct: 0
    },
    {
        question: "O grupo tem que voltar a pé para o acampamento depois de descobrir que Merle roubou a van que eles estavam dirigindo. Eles encontram o acampamento sob ataque de walkers. Três pessoas são mordidas no episódio 4, quem são elas?",
        options: ["Amy, Jim, Ed", "Andrea, Jacqui, Dale", "Carol, Shane, Sophie", "Amy, Carl, Ed"],
        correct: 0
    },
    {
        question: "Após o ataque, Rick sugere que o grupo vá para o CDC. Ele acredita que o CDC pode ter uma cura que pode ajudar Jim. Jim foi mordido, mas ainda não se transformou em um walker. Shane quer ir na direção oposta, mas para onde ele quer ir?",
        options: ["Fort Benning", "a costa", "Fort Stewart", "as montanhas"],
        correct: 0
    },
    {
        question: "O grupo entra no CDC onde eles encontram o Dr. Jenner. O Dr. Jenner diz ao grupo que o prédio vai se autodestruir. O grupo opta por sair, mas uma pessoa fica para trás com o Dr. Jenner. Quem finalmente decide acabar com sua vida?",
        options: ["Jacqui", "Dale", "Andrea", "Jim"],
        correct: 0
    },
    {
        question: "Qual é o nome da arma favorita de Negan?",
        options: ["Lucille", "Judith", "Michonne", "Andrea"],
        correct: 0
    },
    {
        question: "Quem mata o Governador?",
        options: ["Michonne", "Rick", "Daryl", "Carl"],
        correct: 0
    },
    {
        question: "Qual é o nome do filho de Rick e Michonne?",
        options: ["RJ", "Carl", "Judith", "Hershel"],
        correct: 0
    },
    {
        question: "Quem é conhecido como 'O Rei' no Reino?",
        options: ["Ezekiel", "Morgan", "Jerry", "Shiva"],
        correct: 0
    },
    {
        question: "Qual animal de estimação Ezekiel tinha?",
        options: ["Um tigre", "Um cão", "Um cavalo", "Um gato"],
        correct: 0
    },
    {
        question: "Como se chama o tigre de Ezekiel?",
        options: ["Shiva", "Nala", "Simba", "Scar"],
        correct: 0
    },
    {
        question: "Quem mata Abraham?",
        options: ["Negan", "Dwight", "Simon", "Gavin"],
        correct: 0
    },
    {
        question: "Qual é a profissão de Eugene antes do apocalipse?",
        options: ["Cientista", "Professor", "Médico", "Engenheiro"],
        correct: 0
    },
    {
        question: "Quem corta a mão de Rick?",
        options: ["O Governador", "Negan", "Merle", "Shane"],
        correct: 0
    },
    {
        question: "Qual é o nome da filha de Carol?",
        options: ["Sophia", "Lizzie", "Mika", "Judith"],
        correct: 0
    },
    {
        question: "Quem mata Shane?",
        options: ["Rick", "Carl", "Daryl", "Lori"],
        correct: 0
    },
    {
        question: "Qual é o nome do irmão de Daryl?",
        options: ["Merle", "Shane", "Glenn", "T-Dog"],
        correct: 0
    },
    {
        question: "Quem é o líder dos Sussurradores?",
        options: ["Alpha", "Beta", "Gamma", "Lydia"],
        correct: 0
    },
    {
        question: "Como se chama a filha de Alpha?",
        options: ["Lydia", "Enid", "Tara", "Rosita"],
        correct: 0
    },
    {
        question: "Quem mata Alpha?",
        options: ["Negan", "Daryl", "Carol", "Michonne"],
        correct: 0
    },
    {
        question: "Qual é o nome da esposa de Glenn?",
        options: ["Maggie", "Beth", "Lori", "Andrea"],
        correct: 0
    },
    {
        question: "Quem é o pai de Judith?",
        options: ["Shane", "Rick", "Daryl", "Glenn"],
        correct: 0
    },
    {
        question: "Qual é o nome do médico no Hilltop?",
        options: ["Carson", "Denise", "Hershel", "Eugene"],
        correct: 0
    },
    {
        question: "Quem mata Beth?",
        options: ["Dawn", "Gorman", "Noah", "Bob"],
        correct: 0
    },
    {
        question: "Qual é o nome do hospital onde Beth é mantida prisioneira?",
        options: ["Grady Memorial Hospital", "Atlanta General", "Mercy Hospital", "St. Mary's"],
        correct: 0
    },
    {
        question: "Quem é o líder dos Salvadores antes de Negan?",
        options: ["Ninguém, Negan sempre foi o líder", "Simon", "Dwight", "Gavin"],
        correct: 0
    },
    {
        question: "Qual é o nome da comunidade liderada por Deanna?",
        options: ["Alexandria", "Woodbury", "Terminus", "Hilltop"],
        correct: 0
    },
    {
        question: "Quem mata Lori?",
        options: ["Carl", "Rick", "Walkers", "Maggie"],
        correct: 0
    },
    {
        question: "Qual é o nome do cachorro de Daryl?",
        options: ["Dog", "Rex", "Max", "Buddy"],
        correct: 0
    },
    {
        question: "Quem é conhecido como 'O Açougueiro'?",
        options: ["Gareth", "Negan", "O Governador", "Joe"],
        correct: 0
    },
    {
        question: "Qual é o nome da arma de Michonne?",
        options: ["Katana", "Machete", "Espada", "Facão"],
        correct: 0
    },
    {
        question: "Quem mata Tyreese?",
        options: ["Noah (indiretamente)", "Walkers", "O Governador", "Dawn"],
        correct: 0
    },
    {
        question: "Qual é o nome da irmã de Maggie?",
        options: ["Beth", "Lori", "Andrea", "Amy"],
        correct: 0
    },
    {
        question: "Quem é o líder dos Lobos?",
        options: ["Owen", "Aaron", "Morgan", "Eastman"],
        correct: 0
    },
    {
        question: "Qual é o nome da fazenda onde o grupo fica na segunda temporada?",
        options: ["Fazenda Greene", "Fazenda Miller", "Fazenda Johnson", "Fazenda Smith"],
        correct: 0
    },
    {
        question: "Quem mata Dale?",
        options: ["Daryl", "Rick", "Shane", "Carl"],
        correct: 0
    },
    {
        question: "Qual é o nome do grupo de bandidos liderado por Joe?",
        options: ["Os Reivindicadores", "Os Lobos", "Os Salvadores", "Os Sussurradores"],
        correct: 0
    },
    {
        question: "Quem é o primeiro a morrer no grupo original de Atlanta?",
        options: ["Amy", "Jim", "Ed", "Jacqui"],
        correct: 0
    },
    {
        question: "Qual é o nome da prisão onde o grupo se estabelece?",
        options: ["West Georgia Correctional Facility", "Atlanta State Prison", "Georgia State Prison", "Fulton County Jail"],
        correct: 0
    },
    {
        question: "Quem mata Andrea?",
        options: ["Ela mesma", "O Governador", "Milton", "Walkers"],
        correct: 0
    },
    {
        question: "Qual é o nome do cientista no CDC?",
        options: ["Dr. Jenner", "Dr. Carson", "Dr. Stevens", "Dr. Edwards"],
        correct: 0
    },
    {
        question: "Quem é o líder de Oceanside?",
        options: ["Natania", "Cyndie", "Rachel", "Beatrice"],
        correct: 0
    },
    {
        question: "Qual é o nome da comunidade de lixo?",
        options: ["Heapsters", "Scavengers", "Junkyard", "Garbage People"],
        correct: 0
    },
    {
        question: "Quem é a líder dos Heapsters?",
        options: ["Jadis", "Tamiel", "Brion", "Winslow"],
        correct: 0
    },
    {
        question: "Qual é o nome verdadeiro de Jesus?",
        options: ["Paul Rovia", "Paul Monroe", "Jesus Martinez", "Paulo Silva"],
        correct: 0
    },
    {
        question: "Quem mata Jesus?",
        options: ["Um Sussurrador", "Beta", "Alpha", "Negan"],
        correct: 0
    },
    {
        question: "Qual é o nome da esposa de Abraham?",
        options: ["Ellen", "Rosita", "Sasha", "Tara"],
        correct: 0
    },
    {
        question: "Quem mata Bob Stookey?",
        options: ["Gareth e os Caçadores", "Walkers", "O Governador", "Negan"],
        correct: 0
    },
    {
        question: "Qual é o nome do filho de Abraham?",
        options: ["A.J.", "Bobby", "Carl", "Glenn"],
        correct: 0
    },
    {
        question: "Quem é o segundo em comando de Negan?",
        options: ["Simon", "Dwight", "Gavin", "Eugene"],
        correct: 0
    },
    {
        question: "Qual é o nome da ex-esposa de Dwight?",
        options: ["Sherry", "Tina", "Honey", "Laura"],
        correct: 0
    },
    {
        question: "Quem queima o rosto de Dwight?",
        options: ["Negan", "Simon", "Gavin", "Rick"],
        correct: 0
    },
    {
        question: "Qual é o nome da irmã de Dwight?",
        options: ["Tina", "Sherry", "Laura", "Amber"],
        correct: 0
    },
    {
        question: "Quem mata Gavin?",
        options: ["Morgan", "Rick", "Ezekiel", "Carol"],
        correct: 0
    },
    {
        question: "Qual é o nome do lugar onde Rick 'morre'?",
        options: ["A ponte", "O hospital", "A prisão", "Alexandria"],
        correct: 0
    },
    {
        question: "Quem salva Rick da explosão na ponte?",
        options: ["Jadis/Anne", "Michonne", "Daryl", "Carol"],
        correct: 0
    },
    {
        question: "Qual é o nome verdadeiro de Jadis?",
        options: ["Anne", "Jane", "Alice", "Amy"],
        correct: 0
    },
    {
        question: "Quem é o líder da Commonwealth?",
        options: ["Pamela Milton", "Mercer", "Yumiko", "Eugene"],
        correct: 0
    },
    {
        question: "Qual é o nome do general da Commonwealth?",
        options: ["Mercer", "Hornsby", "Sebastian", "Max"],
        correct: 0
    },
    {
        question: "Quem é o filho de Pamela Milton?",
        options: ["Sebastian", "Max", "Mercer", "Hornsby"],
        correct: 0
    },
    {
        question: "Qual é o nome da irmã de Yumiko?",
        options: ["Michiko", "Tomi", "Max", "Princess"],
        correct: 0
    },
    {
        question: "Quem mata Siddiq?",
        options: ["Dante", "Alpha", "Beta", "Negan"],
        correct: 0
    },
    {
        question: "Qual é o nome do médico que substitui Siddiq?",
        options: ["Dante", "Tomi", "Carson", "Eugene"],
        correct: 0
    },
    {
        question: "Quem é Princess?",
        options: ["Juanita Sanchez", "Stephanie", "Magna", "Connie"],
        correct: 0
    },
    {
        question: "Qual é o nome da comunidade de Magna?",
        options: ["Não tinha nome específico", "Hilltop", "Kingdom", "Oceanside"],
        correct: 0
    },
    {
        question: "Quem é surda no grupo de Magna?",
        options: ["Connie", "Kelly", "Yumiko", "Luke"],
        correct: 0
    },
    {
        question: "Qual é o nome do irmão de Connie?",
        options: ["Kelly", "Luke", "Yumiko", "Magna"],
        correct: 0
    },
    {
        question: "Quem toca violino no grupo?",
        options: ["Luke", "Alden", "Jerry", "Aaron"],
        correct: 0
    },
    {
        question: "Qual é o nome da namorada de Aaron?",
        options: ["Eric", "Jesus", "Daryl", "Ross"],
        correct: 0
    },
    {
        question: "Quem adota Gracie?",
        options: ["Aaron", "Rick", "Michonne", "Carol"],
        correct: 0
    },
    {
        question: "Qual é o nome do filho adotivo de Carol?",
        options: ["Henry", "Sam", "Ron", "Carl"],
        correct: 0
    },
    {
        question: "Quem mata Henry?",
        options: ["Alpha", "Beta", "Lydia", "Negan"],
        correct: 0
    },
    {
        question: "Qual é o nome da mãe de Carl e Judith?",
        options: ["Lori", "Michonne", "Andrea", "Carol"],
        correct: 0
    },
    {
        question: "Quem cuida de Judith depois da morte de Lori?",
        options: ["Rick e Carl", "Michonne", "Carol", "Daryl"],
        correct: 0
    },
    {
        question: "Qual é o apelido de Judith?",
        options: ["Little Ass Kicker", "Judy", "JJ", "Baby Girl"],
        correct: 0
    },
    {
        question: "Quem ensina Judith a atirar?",
        options: ["Rick", "Daryl", "Michonne", "Carl"],
        correct: 0
    },
    {
        question: "Qual é o nome do cavalo de Rick no primeiro episódio?",
        options: ["Não é mencionado", "Thunder", "Spirit", "Flame"],
        correct: 0
    },
    {
        question: "Quem encontra Rick no hospital?",
        options: ["Morgan", "Shane", "Lori", "Carl"],
        correct: 0
    },
    {
        question: "Qual é o nome do filho de Morgan?",
        options: ["Duane", "Carl", "Henry", "Benjamin"],
        correct: 0
    },
    {
        question: "Quem mata a esposa de Morgan?",
        options: ["Ela vira walker", "Shane", "Rick", "Ninguém"],
        correct: 0
    },
    {
        question: "Qual é o nome da esposa de Morgan?",
        options: ["Jenny", "Lori", "Carol", "Andrea"],
        correct: 0
    },
    {
        question: "Quem treina Morgan em artes marciais?",
        options: ["Eastman", "Benjamin", "King Ezekiel", "Jesus"],
        correct: 0
    },
    {
        question: "Qual é o nome do psiquiatra que treina Morgan?",
        options: ["Dr. Eastman", "Dr. Jenner", "Dr. Carson", "Dr. Stevens"],
        correct: 0
    },
    {
        question: "Qual é o nome da cabra de Eastman?",
        options: ["Tabitha", "Shiva", "Buttons", "Flame"],
        correct: 0
    },
    {
        question: "Quem mata Eastman?",
        options: ["Crighton Dallas Wilton", "Morgan", "Walkers", "Benjamin"],
        correct: 0
    },
    {
        question: "Qual é o nome do jovem que Morgan treina no Reino?",
        options: ["Benjamin", "Henry", "Carl", "Duane"],
        correct: 0
    },
    {
        question: "Quem mata Benjamin?",
        options: ["Jared", "Gavin", "Simon", "Negan"],
        correct: 0
    },
    {
        question: "Qual é o nome do irmão mais novo de Benjamin?",
        options: ["Henry", "Carl", "Duane", "RJ"],
        correct: 0
    },
    {
        question: "Quem adota Henry depois da morte de Benjamin?",
        options: ["Carol", "Ezekiel", "Morgan", "Jerry"],
        correct: 0
    },
    {
        question: "Qual é o nome do assistente de Ezekiel?",
        options: ["Jerry", "Morgan", "Benjamin", "Henry"],
        correct: 0
    },
    {
        question: "Qual é a frase favorita de Jerry?",
        options: ["\"Dude!\"", "\"Your Majesty!\"", "\"Holy moly!\"", "\"Awesome!\""],
        correct: 0
    },
    {
        question: "Quem é o ferreiro de Alexandria?",
        options: ["Tobin", "Aaron", "Eric", "Ross"],
        correct: 0
    },
    {
        question: "Qual é o nome do médico de Alexandria?",
        options: ["Pete Anderson", "Denise", "Carson", "Siddiq"],
        correct: 0
    },
    {
        question: "Quem mata Pete Anderson?",
        options: ["Rick", "Deanna", "Reg", "Abraham"],
        correct: 0
    },
    {
        question: "Qual é o nome da esposa de Pete Anderson?",
        options: ["Jessie", "Deanna", "Olivia", "Francine"],
        correct: 0
    },
    {
        question: "Quem mata Jessie?",
        options: ["Rick", "Walkers", "Pete", "Ron"],
        correct: 0
    },
    {
        question: "Qual é o nome do filho mais velho de Jessie?",
        options: ["Ron", "Sam", "Carl", "Enid"],
        correct: 0
    },
    {
        question: "Quem mata Ron?",
        options: ["Michonne", "Rick", "Carl", "Daryl"],
        correct: 0
    },
    {
        question: "Qual é o nome do filho mais novo de Jessie?",
        options: ["Sam", "Ron", "Carl", "Henry"],
        correct: 0
    },
    {
        question: "Quem mata Sam?",
        options: ["Walkers", "Rick", "Pete", "Ron"],
        correct: 0
    },
    {
        question: "Qual é o nome da namorada de Carl?",
        options: ["Enid", "Beth", "Sophia", "Lydia"],
        correct: 0
    },
    {
        question: "De onde vem Enid originalmente?",
        options: ["De fora das muralhas", "Hilltop", "Kingdom", "Oceanside"],
        correct: 0
    },
    {
        question: "Quem mata Enid?",
        options: ["Alpha", "Beta", "Lydia", "Negan"],
        correct: 0
    },
    {
        question: "Qual é o nome do namorado de Enid depois de Carl?",
        options: ["Alden", "Luke", "Aaron", "Jerry"],
        correct: 0
    },
    {
        question: "Quem é Alden?",
        options: ["Ex-Salvador", "Alexandrino", "Hilltoper", "Oceansider"],
        correct: 0
    },
    {
        question: "Qual é a profissão de Alden?",
        options: ["Construtor", "Médico", "Soldado", "Fazendeiro"],
        correct: 0
    },
    {
        question: "Quem mata Alden?",
        options: ["Maggie (por misericórdia)", "Negan", "Walkers", "Beta"],
        correct: 0
    },
    {
        question: "Qual é o nome da líder de Alexandria depois de Deanna?",
        options: ["Rick", "Michonne", "Aaron", "Abraham"],
        correct: 0
    },
    {
        question: "Quem substitui Rick como líder de Alexandria?",
        options: ["Michonne", "Daryl", "Carol", "Aaron"],
        correct: 0
    },
    {
        question: "Qual é o nome do conselheiro de Deanna?",
        options: ["Reg Monroe", "Aaron", "Eric", "Tobin"],
        correct: 0
    },
    {
        question: "Quem mata Reg Monroe?",
        options: ["Pete Anderson", "Rick", "Walkers", "Deanna"],
        correct: 0
    },
    {
        question: "Qual é o nome da despenseira de Alexandria?",
        options: ["Olivia", "Francine", "Denise", "Tara"],
        correct: 0
    },
    {
        question: "Quem mata Olivia?",
        options: ["Arat", "Negan", "Simon", "Dwight"],
        correct: 0
    },
    {
        question: "Qual é o nome da médica de Alexandria depois de Pete?",
        options: ["Denise", "Carson", "Siddiq", "Dante"],
        correct: 0
    },
    {
        question: "Quem mata Denise?",
        options: ["Dwight", "Negan", "Daryl", "Simon"],
        correct: 0
    },
    {
        question: "Qual é o nome da namorada de Denise?",
        options: ["Tara", "Rosita", "Sasha", "Maggie"],
        correct: 0
    },
    {
        question: "De onde Tara vem originalmente?",
        options: ["Do grupo do Governador", "Alexandria", "Hilltop", "Terminus"],
        correct: 0
    },
    {
        question: "Quem salva Tara de Oceanside?",
        options: ["Cyndie", "Natania", "Rachel", "Beatrice"],
        correct: 0
    },
    {
        question: "Qual é o nome da avó de Cyndie?",
        options: ["Natania", "Rachel", "Beatrice", "Kathy"],
        correct: 0
    },
    {
        question: "Quem mata Natania?",
        options: ["Oceanside (por traição)", "Saviors", "Walkers", "Simon"],
        correct: 0
    },
    {
        question: "Qual é o nome da mãe de Cyndie?",
        options: ["Não é mencionado", "Rachel", "Beatrice", "Kathy"],
        correct: 0
    },
    {
        question: "Quem lidera Oceanside depois de Natania?",
        options: ["Cyndie", "Rachel", "Beatrice", "Kathy"],
        correct: 0
    },
    {
        question: "Qual é o nome do lugar onde os Sussurradores vivem?",
        options: ["Não tem nome específico", "Whisperer Camp", "Alpha's Territory", "The Wild"],
        correct: 0
    },
    {
        question: "Como os Sussurradores se disfarçam?",
        options: ["Usando peles de walker", "Pintando o rosto", "Usando máscaras", "Cobrindo-se de lama"],
        correct: 0
    },
    {
        question: "Qual é o nome da fronteira dos Sussurradores?",
        options: ["A linha das cabeças", "The Border", "Alpha's Line", "Walker Wall"],
        correct: 0
    },
    {
        question: "Quantas cabeças estavam na fronteira dos Sussurradores?",
        options: ["10", "8", "12", "15"],
        correct: 0
    },
    {
        question: "Quem encontra a fronteira dos Sussurradores primeiro?",
        options: ["Siddiq", "Daryl", "Carol", "Michonne"],
        correct: 0
    },
    {
        question: "Qual é o nome da horda gigante dos Sussurradores?",
        options: ["A Horda", "The Mega Herd", "Alpha's Army", "Walker Storm"],
        correct: 0
    },
    {
        question: "Quem destrói a horda dos Sussurradores?",
        options: ["Carol", "Daryl", "Negan", "Lydia"],
        correct: 0
    },
    {
        question: "Qual é o nome do segundo em comando de Alpha?",
        options: ["Beta", "Gamma", "Delta", "Epsilon"],
        correct: 0
    },
    {
        question: "Qual era a profissão de Beta antes do apocalipse?",
        options: ["Cantor country", "Ator", "Escritor", "Músico"],
        correct: 0
    },
    {
        question: "Qual é o nome artístico de Beta?",
        options: ["Half Moon", "Country Star", "The Voice", "Southern Man"],
        correct: 0
    },
    {
        question: "Quem mata Beta?",
        options: ["Daryl", "Negan", "Carol", "Michonne"],
        correct: 0
    },
    {
        question: "Qual é o nome da terceira em comando dos Sussurradores?",
        options: ["Gamma/Mary", "Delta", "Epsilon", "Zeta"],
        correct: 0
    },
    {
        question: "Qual é o nome verdadeiro de Gamma?",
        options: ["Mary", "Sarah", "Lisa", "Anna"],
        correct: 0
    },
    {
        question: "Quem mata Gamma?",
        options: ["Beta", "Alpha", "Daryl", "Carol"],
        correct: 0
    }
];

// Função para embaralhar array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Função para obter perguntas embaralhadas
function getShuffledQuestions() {
    return shuffleArray(QUESTIONS);
}
