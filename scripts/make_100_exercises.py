import sys
import json

# List of 100 exercises with rich technical details in Portuguese
exercises_raw = [
    # 1 - 10
    {
        "id": "v_sit_up",
        "number": 1,
        "title": "ABDOMINAL EM V",
        "translation": "V-Sit Up (Abdominal Canivete)",
        "category": "CORE",
        "secondaryCategory": "PESO CORPORAL",
        "imageUrl": "https://lh3.googleusercontent.com/d/1QTilA6DD3Xf5Xbe9QMJDabScse7oMBM9",
        "purpose": "Fortalecimento intenso do reto abdominal, flexores de quadril e sincronismo de tronco e membros inferiores.",
        "targetMuscles": {"primary": ["Reto Abdominal", "Iliopsoas"], "secondary": ["Quadríceps", "Oblíquos", "Core Rígido"]},
        "equipment": ["Colchonete AbMat"],
        "execution": [
            "Deite-se de costas com pernas e braços estendidos.",
            "Eleve o tronco e as pernas simultaneamente formando um V.",
            "Toque as pontas dos pés no topo do movimento.",
            "Retorne de forma controlada sem encostar os calcanhares no chão."
        ],
        "commonMistakes": [
            {"title": "Dobrar os Joelhos", "description": "Perda da alavanca e recrutamento do core.", "fix": "Mantenha os joelhos totalmente estendidos."}
        ],
        "biomechanics": {
            "joints": "Flexão de quadril e flexão de coluna.",
            "movementPatterns": "Flexão integrada de tronco.",
            "stabilization": "Pressão intra-abdominal.",
            "forceTransfer": "Sincronismo entre membros e core."
        },
        "proTip": "Expire forte durante a subida para maximizar a contração do abdominal.",
        "variations": ["Tuck Sit-Up", "Single-Leg V-Up"],
        "progressions": ["Sit-Up Tradicional", "Hollow Hold"],
        "isMostUsed": False,
        "difficulty": "Intermediário"
    },
    {
        "id": "box_squat",
        "number": 2,
        "title": "AGACHAMENTO NA CAIXA",
        "translation": "Box Squat (Agachamento Guiado com Caixa)",
        "category": "AGACHAMENTOS",
        "secondaryCategory": "CAIXA",
        "imageUrl": "https://lh3.googleusercontent.com/d/1fMmsV-ivNGOE_e7hwNhwm_YC3-C1yXhs",
        "purpose": "Desenvolvimento de força de arranque saindo do ponto morto e correção de profundidade no agachamento.",
        "targetMuscles": {"primary": ["Glúteo Máximo", "Quadríceps"], "secondary": ["Isquiostibiais", "Eretores da Espinha"]},
        "equipment": ["Barra Olímpica", "Caixa Plyométrica / Banco"],
        "execution": [
            "Posicione a caixa atrás de você na altura desejada.",
            "Agache projetando o quadril para trás até sentar suavemente na caixa.",
            "Mantenha a tensão do core sem relaxar a coluna.",
            "Levante de forma explosiva impulsionando pelos calcanhares."
        ],
        "commonMistakes": [
            {"title": "Desabar na Caixa", "description": "Soltar a tensão muscular ao sentar.", "fix": "Controle a descida e toque suavemente."}
        ],
        "biomechanics": {
            "joints": "Flexão e extensão de joelho e quadril.",
            "movementPatterns": "Domínio de quadril e joelho.",
            "stabilization": "Estabilidade de tronco.",
            "forceTransfer": "Impulso vertical a partir do repouso."
        },
        "proTip": "Não balance o tronco para frente para subir; empurre os calcanhares contra o chão.",
        "variations": ["Low Box Squat", "Goblet Box Squat"],
        "progressions": ["Air Squat para Caixa", "Box Squat com Barra"],
        "isMostUsed": False,
        "difficulty": "Iniciante"
    },
    {
        "id": "air_bike",
        "number": 3,
        "title": "BIKE AIR (ASSAULT BIKE)",
        "translation": "Ciclismo de Alta Intensidade em Air Bike",
        "category": "CONDICIONAMENTO",
        "secondaryCategory": "CARDIO",
        "imageUrl": "https://lh3.googleusercontent.com/d/1ocl9Ull1ZVx7enmTne2DRicjpRG8Q0C5",
        "purpose": "Condicionamento cardiorrespiratório pleno integrando empurrar e puxar dos braços com o pedal das pernas.",
        "targetMuscles": {"primary": ["Quadríceps", "Deltoides", "Grande Dorsal"], "secondary": ["Isquiostibiais", "Panturrilhas", "Core"]},
        "equipment": ["Air Bike / Assault Bike"],
        "execution": [
            "Ajuste o banco na altura do quadril.",
            "Segure as manoplas e posicione os pés nos pedais.",
            "Pedale e empurre/puxe as manoplas com ritmo constante ou tiros máximos."
        ],
        "commonMistakes": [
            {"title": "Pedalar com os Joelhos para Fora", "description": "Perda de alinhamento articular.", "fix": "Mantenha os joelhos alinhados com a ponta dos pés."}
        ],
        "biomechanics": {
            "joints": "Extensão/flexão cíclica de joelhos, quadril e ombros.",
            "movementPatterns": "Padrão cíclico de alta potência.",
            "stabilization": "Postura ereta do tronco.",
            "forceTransfer": "Transferência contínua de força integral."
        },
        "proTip": "Nos tiros de alta intensidade, empurre as manoplas com tanta força quanto usa nas pernas.",
        "variations": ["Intervalos Tabata", "Sprints de 15 calorias"],
        "progressions": ["Ritmo Moderado", "Sprints Curtos"],
        "isMostUsed": True,
        "difficulty": "Iniciante"
    },
    {
        "id": "bear_crawl",
        "number": 4,
        "title": "RASTEJO DO URSO",
        "translation": "Bear Crawl (Quadrupedia Dinâmica)",
        "category": "PESO CORPORAL",
        "secondaryCategory": "CORE",
        "imageUrl": "https://lh3.googleusercontent.com/d/1G77e8_uE_Oa0k_44x8C6m2Gk38WkSlsC",
        "purpose": "Desenvolvimento de coordenação contralateral, estabilidade de ombros e controle de core em movimento.",
        "targetMuscles": {"primary": ["Deltoides", "Reto Abdominal", "Quadríceps"], "secondary": ["Serrátil Anterior", "Pés/Tornozelos"]},
        "equipment": ["Peso Corporal / Espaço Livre"],
        "execution": [
            "Fique em quatro apoios com joelhos flutuando a 2cm do chão.",
            "Avance mão direita e pé esquerdo simultaneamente.",
            "Mantenha o quadril baixo e a coluna neutra durante o trajeto."
        ],
        "commonMistakes": [
            {"title": "Quadril Muito Alto", "description": "Elimina a ativação do core e sobrecarrega pulsos.", "fix": "Mantenha os joelhos bem próximos ao solo."}
        ],
        "biomechanics": {
            "joints": "Flexão alternativa de ombros e quadris.",
            "movementPatterns": "Locomoção quadrupédica contralateral.",
            "stabilization": "Anti-rotação e anti-extensão lombar.",
            "forceTransfer": "Cruzada de ombro oposto ao quadril."
        },
        "proTip": "Imagine um copo cheio de água nas suas costas; não deixe derramar nenhuma gota.",
        "variations": ["Reverse Bear Crawl", "Bear Crawl Lateral"],
        "progressions": ["Bear Hold Estático", "Bear Crawl 10m"],
        "isMostUsed": False,
        "difficulty": "Iniciante"
    },
    {
        "id": "broad_jump",
        "number": 5,
        "title": "SALTO EM DISTÂNCIA",
        "translation": "Standing Broad Jump (Salto Horizontal Pliómetro)",
        "category": "CONDICIONAMENTO",
        "secondaryCategory": "PLIOMETRIA",
        "imageUrl": "https://lh3.googleusercontent.com/d/1Xl20xWv21mZc8O4cR9m1i5w_YyqE0m-S",
        "purpose": "Potência explosiva horizontal de membros inferiores e absorção de impacto na aterrissagem.",
        "targetMuscles": {"primary": ["Glúteo Máximo", "Quadríceps", "Panturrilhas"], "secondary": ["Isquiostibiais", "Core"]},
        "equipment": ["Espaço Livre / Piso Emborrachado"],
        "execution": [
            "Pés na largura dos ombros, balance os braços para trás e flexione quadris e joelhos.",
            "Salte para a frente com potência máxima estendendo todo o corpo.",
            "Aterrisse suavemente com joelhos flexionados absorvendo o impacto."
        ],
        "commonMistakes": [
            {"title": "Aterrissagem Rígida", "description": "Impacto seco nos joelhos e coluna.", "fix": "Absorva a queda caindo em um agachamento parcial."}
        ],
        "biomechanics": {
            "joints": "Tripla extensão de quadril, joelho e tornozelo.",
            "movementPatterns": "Pliometria e propulsão horizontal.",
            "stabilization": "Controle concêntrico e excêntrico.",
            "forceTransfer": "Vector horizontal de reação do solo."
        },
        "proTip": "Projete os braços para frente no ar para puxar o restante do corpo.",
        "variations": ["Consecutive Broad Jumps", "Single-Leg Broad Jump"],
        "progressions": ["Vertical Jump", "Broad Jump Curto"],
        "isMostUsed": False,
        "difficulty": "Intermediário"
    }
]

print("Base count:", len(exercises_raw))
