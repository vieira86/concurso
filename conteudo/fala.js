MATERIA('fala','Reconhecimento de fala, transcrição e IA','P2',String.raw`
@ as-sinal | Do som ao dado: sinal, ruído e atributos acústicos | pasta: Reconhecimento de fala
**ASR** (reconhecimento automático de fala) converte áudio em texto. Junta processamento digital de sinais e processamento de linguagem natural. Não confunda com **TTS**, que faz o caminho inverso (texto em fala), nem com reconhecimento de **locutor** (quem fala).
## Conversão analógico-digital (ADC)
| Etapa | O que faz | Eixo |
| Amostragem | Mede o sinal em instantes definidos | Tempo |
| Quantização | Aproxima cada medida de um nível discreto | Amplitude |
| Codificação | Representa em binário | - |
- **Teorema de Nyquist**: a taxa de amostragem deve superar o **dobro** da maior frequência do sinal; abaixo disso, ocorre **aliasing**.
- Usual para fala em ASR: **16 kHz** (telefonia: 8 kHz). Mais que isso aumenta o volume de dados sem melhora garantida.
- **Profundidade de bits**: n bits dão 2^n níveis (16 bits = 65.536). Mais bits, menor **erro de quantização**.
- **Clipping**: saturação que corta os picos. A informação perdida **não volta** com normalização.
## Pré-processamento
- **Redução de ruído**: filtros de frequência, subtração espectral (melhor com ruído estável), filtro de Wiener, redes neurais.
- **Normalização de amplitude**: iguala volumes; aumenta fala **e** ruído.
- **VAD** (detecção de atividade de voz): separa fala de não fala. Não diz quem fala nem o que foi dito.
- **Desreverberação**: a reverberação são reflexões muito próximas; o **eco** é percebido separadamente.
## Atributos acústicos
- **Forma de onda**: amplitude no tempo.
- **Espectrograma**: energia por frequência ao longo do tempo.
- **Formantes**: ressonâncias do trato vocal, essenciais para as **vogais**.
- **MFCC**: coeficientes na escala **Mel**, que imita a percepção humana; resume a envoltória espectral.
## Decodificação e erros
No modelo clássico: **modelo acústico** (som e unidades da fala), **dicionário de pronúncia** e **modelo de linguagem** (sequências plausíveis de palavras).
**WER = (S + D + I) / N**, em que S são substituições, D deleções, I inserções e N o total de palavras da **referência**.
Exemplo: referência "a sessão foi encerrada hoje" (5 palavras), saída "a seção foi encerrada". S = 1, D = 1, I = 0. WER = 2/5 = **40%**.
> A WER **pode passar de 100%**, porque as inserções não têm teto. E ela dá o **mesmo peso** a todo erro: trocar "não" por "um" conta igual a trocar "a" por "o".
?E Na digitalização do áudio, a quantização determina o número de medições do sinal por segundo. :: Isso é a amostragem. A quantização trata dos níveis de amplitude.
?C Para representar adequadamente componentes de até 8 kHz, a taxa de amostragem deve ser de, no mínimo, cerca de 16 kHz. :: É o critério de Nyquist: o dobro da maior frequência.
?E A normalização de amplitude recupera os trechos de fala perdidos por saturação durante a captura. :: O clipping destrói informação. Normalizar só ajusta o nível.
?E A taxa de erro por palavra (WER) varia necessariamente entre 0% e 100%. :: Com muitas inserções, a soma S + D + I supera N.
?C Se a referência tem 50 palavras e a transcrição automática apresenta 4 substituições, 3 omissões e 3 inserções, a WER é de 20%. :: (4 + 3 + 3) / 50 = 0,20.
?E A detecção de atividade de voz identifica qual orador está com a palavra em cada trecho da gravação. :: O VAD só separa fala de não fala. Quem responde "quem falou e quando" é a diarização.
?C Se a referência tem 200 palavras e a transcrição apresenta 9 substituições, 6 omissões e 5 inserções, a WER é de 10%. :: (9 + 6 + 5) / 200 = 20 / 200.
?E Um sistema com WER de 5% garante que nenhum erro altere o sentido do discurso. :: A métrica conta palavras, não gravidade. Um "não" omitido pesa tanto quanto um artigo.

@ as-modelos | Modelos end-to-end, LLM de áudio nativo e português brasileiro | pasta: Reconhecimento de fala
## De módulos a modelos end-to-end (E2E)
O sistema tradicional treina componentes separados. O E2E usa **uma rede neural** que mapeia áudio em texto. Vantagens: treino integrado e menos engenharia manual. Limites: exige muitos dados rotulados, é menos interpretável e pode **alucinar**. Pode usar modelo de linguagem externo, mas **não é obrigado** a isso.
| Arquitetura | Ideia | Tempo real? |
| CTC | Dispensa alinhamento prévio; usa o símbolo **blank** e colapsa repetições; supõe independência entre as saídas | Sim, com encoder causal |
| RNN-T | Junta encoder acústico e rede de predição (histórico de símbolos) | Muito adequado |
| Encoder-decoder com atenção | O decoder consulta todo o áudio codificado | Difícil na forma convencional |
**Treinamento**: supervisionado (pares áudio e texto) ou **autossupervisionado** (áudio sem transcrição no pré-treino, como o wav2vec 2.0, com ajuste posterior em dados rotulados).
## LLM multimodal de áudio nativo
- **Cascata**: ASR, depois LLM de texto, depois TTS. Perde entonação, ritmo e pausas.
- **Áudio nativo**: o áudio entra direto no modelo, **sem transcrição intermediária obrigatória**. Capta prosódia e sons do ambiente.
- Riscos: alucinação, leitura errada da prosódia, custo, latência, privacidade e menor **rastreabilidade** entre áudio e texto.
## Desafios no português brasileiro e no plenário
- Sotaques e variação regional; fala espontânea, com hesitação, autocorreção e sobreposição.
- **Homofonia**: sessão, seção, cessão; "a gente" e "agente".
- **OOV**: palavras fora do vocabulário (nomes próprios, siglas novas).
- **Domain shift**: treino em um domínio, uso em outro.
## Adaptação ao domínio parlamentar
| Técnica | Altera os pesos do modelo? |
| Vocabulário personalizado, phrase list | Não |
| Contextual biasing, word boosting | Não: mexe na decodificação |
| Prompt conditioning | Não |
| Fine-tuning | **Sim** |
> **Boosting em excesso** gera falso positivo: o sistema passa a "ouvir" o termo favorecido onde ele não foi dito.
?E O treinamento com CTC exige alinhamento prévio e explícito entre cada fonema e o respectivo intervalo do áudio. :: A CTC foi criada exatamente para dispensar esse alinhamento.
?C Na CTC, o símbolo blank e o colapso de repetições permitem que diferentes alinhamentos representem a mesma transcrição. :: É o mecanismo central da técnica.
?E Sistemas end-to-end dependem obrigatoriamente de um modelo de linguagem externo para produzir texto. :: O uso é opcional. A rede aprende regularidades linguísticas no treino.
?C A arquitetura RNN-T condiciona a predição de cada símbolo tanto ao sinal acústico quanto aos símbolos já emitidos, o que favorece aplicações de baixa latência. :: Por isso é comum em streaming.
?E A inclusão de nomes de parlamentares em uma phrase list equivale a um ajuste fino, pois modifica os parâmetros do modelo. :: Phrase list atua na inferência. Quem altera os pesos é o fine-tuning.
?C O aumento excessivo do peso atribuído a termos regimentais pode elevar o reconhecimento indevido desses termos. :: É o efeito colateral do boosting.
?E Modelos de áudio nativo recebem exclusivamente transcrições textuais, o que garante a preservação da entonação. :: Recebem o próprio áudio. Uma transcrição simples é justamente o que perde a entonação.

@ as-diarizacao | Diarização, tempo real, pontuação e capitalização | pasta: Reconhecimento de fala
## Diarização: "quem falou e quando?"
Fluxo típico: VAD, segmentação, extração de **embeddings** de locutor, **agrupamento**, rótulos (Falante 1, Falante 2).
- **Embedding**: vetor com características da **voz**, não do conteúdo dito.
- **Similaridade de cosseno**: quanto menor o ângulo entre os vetores, **maior** a similaridade.
- Agrupamento é tarefa **não supervisionada** (k-means, hierárquico, espectral).
- **EEND**: diarização neural de ponta a ponta, que lida melhor com sobreposição.
| Tarefa | Pergunta |
| Diarização | Quem falou quando? (rótulos anônimos) |
| Identificação | Qual destas pessoas cadastradas fala? (1 para N) |
| Verificação | Esta voz é mesmo da pessoa X? (1 para 1) |
**DER** = (fala perdida + falso alarme + confusão de falante) / **duração** total da fala de referência. É medida em **tempo**, não em palavras.
## Transcrição em tempo real
- **Streaming**: áudio em blocos, com resultados **parciais** (podem mudar) e **finais** (estáveis).
- **Lote (batch)**: o arquivo inteiro. Em geral mais preciso, por ter contexto dos dois lados.
- **Latência**: soma de captura, rede, inferência, decodificação e estabilização. Existe um **compromisso** entre latência e precisão.
- **Endpointing**: detecta o **fim** do enunciado. Não apaga silêncios.
## Pontuação e capitalização
- **Restauração de pontuação**: insere vírgula, ponto, interrogação. Pode usar só o texto ou também pistas acústicas (pausa, entonação).
- **Truecasing**: restaura maiúsculas e minúsculas. É tarefa **textual** e depende do contexto ("Casa" legislativa e "casa").
- **NER** (reconhecimento de entidades nomeadas) ajuda na capitalização de nomes e órgãos.
- As duas podem vir como pós-processamento ou integradas ao modelo E2E.
> Não troque as funções: **pontuação** marca limites e pausas; **capitalização** trata de maiúsculas. A banca inverte as definições.
?E A diarização atribui automaticamente a cada trecho de fala o nome civil do respectivo orador. :: Ela gera rótulos anônimos. O nome depende de identificação ou de cruzamento com a lista de oradores.
?E O k-means, utilizado no agrupamento de segmentos de voz, é algoritmo de aprendizagem supervisionada. :: É não supervisionado: agrupa sem rótulos.
?C À medida que diminui o ângulo entre dois embeddings de voz não nulos, aumenta a similaridade de cosseno entre eles. :: cos(0°) = 1, o valor máximo.
?E Na transcrição incremental, as hipóteses parciais permanecem inalteradas após a chegada de novos trechos de áudio. :: Os parciais podem ser revistos. Só o resultado final é estável.
?C A restauração automática de pontuação pode combinar o contexto lexical com pistas prosódicas, como a duração das pausas. :: Existem as abordagens textual, acústica e combinada.
?E A métrica DER corresponde à proporção de palavras atribuídas ao falante incorreto. :: Baseia-se em duração e soma três erros: fala perdida, falso alarme e confusão de falante.
?C A sobreposição de falas, comum em apartes, tende a dificultar a diarização. :: Dois falantes no mesmo trecho confundem a atribuição.
?E A capitalização automática limita-se a pôr em maiúscula a primeira letra de cada período. :: Também trata nomes próprios, siglas e cargos, conforme a norma da Casa.

@ as-ferramentas | Whisper, Google, Azure e AWS | pasta: Reconhecimento de fala
| Ferramenta | O que lembrar |
| **Whisper** (OpenAI, 2022) | Transformer **encoder-decoder**; código aberto, pode rodar em servidor próprio; multilíngue; **não faz diarização nativa**; não nasceu para streaming |
| **Google Speech-to-Text** | Reconhecimento **síncrono** (áudio curto), **assíncrono** (longo) e **streaming**; adaptação de fala (phrase sets); diarização |
| **Azure Speech** | Tempo real e lote; **Custom Speech** (treina com textos e áudios próprios); **Phrase List** (reforço leve, sem treino) |
| **Amazon Transcribe** | Lote e streaming; vocabulário personalizado; **estabilização de resultados parciais**; rótulos de falante |
## Whisper por dentro
O áudio é tratado em janelas de **30 segundos** e convertido em espectrograma log-Mel. O **encoder** gera representações acústicas; o **decoder** gera o texto, token a token. Também traduz fala para o **inglês**. Pode alucinar em silêncio ou ruído.
Segundo o material da sua pasta, a OpenAI recomenda migrar da API whisper-1 para modelos mais novos, com descontinuação anunciada para 26/2/2027. O projeto aberto no GitHub continua disponível.
## API e nuvem
Fluxo: o cliente envia áudio e configuração (idioma, codificação, taxa), o serviço processa e devolve texto e metadados (tempos, alternativas, **pontuação de confiança**). SDK é o pacote que facilita a chamada; a API é a interface.
> **Confiança alta não é prova de acerto**. Ela é uma estimativa do próprio modelo e serve para **priorizar** a revisão, nunca para dispensá-la.
?E O decoder do Whisper é o componente responsável por atribuir cada palavra ao participante que a pronunciou. :: O decoder gera o texto. O Whisper original não tem diarização.
?C Por ter código e pesos abertos, o Whisper pode ser executado em infraestrutura própria, o que é relevante para áudios sigilosos. :: Rodar localmente evita enviar o áudio a terceiros.
?E A pontuação de confiança elevada em todas as palavras dispensa a revisão humana de uma transcrição oficial. :: Confiança é estimativa, e modelos podem errar com confiança alta.
?E No Azure, o recurso Custom Speech destina-se à geração de voz sintética personalizada. :: Custom Speech adapta o reconhecimento. Voz sintética é TTS.
?C Para transcrever um arquivo de várias horas já gravado, sem necessidade de resposta imediata, a modalidade assíncrona ou em lote é a mais adequada. :: Streaming é para áudio ao vivo.
?C No reconhecimento em streaming, recursos de estabilização reduzem a alteração de palavras já exibidas nos resultados parciais. :: É o que oferece a partial-result stabilization do Amazon Transcribe.
?E A adoção de serviço de transcrição em nuvem transfere integralmente ao fornecedor a responsabilidade pela proteção dos dados pessoais. :: O órgão continua controlador e responde por suas decisões. O fornecedor atua, em regra, como operador.

@ as-degravacao | Degravação, revisão e controle de qualidade | pasta: Reconhecimento de fala
## Três atividades distintas
| Atividade | Quem | Resultado |
| Transcrição automática | Sistema de ASR | Texto bruto |
| Degravação | Pessoa, com ou sem IA | Registro documental de áudio ou vídeo |
| Revisão humana | Revisor, **com o áudio** | Texto conferido e corrigido |
**Revisar** é verificar a fidelidade e corrigir erros. **Editar** é mudar apresentação ou redação conforme critérios.
## Graus de fidelidade
- **Literal (verbatim)**: tudo, inclusive hesitações e repetições.
- **Literal limpa**: retira hesitações sem valor informacional e preserva o sentido.
- **Editada**: ajusta para a norma escrita, sem mudar o conteúdo.
A fidelidade exigida do registro parlamentar é **semântica**: ajustar concordância é aceitável; suavizar ou completar a ideia do orador, não.
## Human in the loop (HITL)
A pessoa participa em algum ponto do ciclo: prepara dados, supervisiona, corrige, valida. Corrigir uma palavra na tela **não atualiza** o modelo na hora: é preciso coletar as correções e treinar de novo. HITL **não é** sinônimo de aprendizado por reforço.
Estratégias: revisão integral, por **baixa confiança**, por amostragem, por risco.
## Convenções de formatação
Identificação do orador (nome, partido, UF, função na sessão), marcação de tempo, **eventos não verbais** entre parênteses (palmas, campainha, pausa), interrupções, apartes, sobreposição e trechos inaudíveis. Trecho inaudível se **sinaliza**; nunca se inventa.
## Normalização de texto
Converte forma falada em escrita: "pê éle dois mil trezentos e trinta de dois mil e vinte e dois" vira **PL 2.330/2022**. Técnicas: regras, **regex** (padrões) e modelos neurais. A normalização por LLM não garante a grandeza de valores: "milhões" pode virar "bilhões".
## Ferramentas e recursos
**CAT** (transcrição assistida por computador), pedal, controle de velocidade, dicionário, **expansão de texto** (código vira frase pronta, sem mexer no ASR), autocompletar, histórico de versões.
**Alinhamento forçado**: casa um texto **já conhecido** com os instantes do áudio. Não identifica orador.
Exemplos do material: Express Scribe, oTranscribe, ELAN, Subtitle Edit, Descript, Sonix.
## Controle de qualidade
- **Revisão em dupla**: sequencial ou independente (cega), com reconciliação.
- **Auditoria por amostra**: a amostra **aleatória** permite estimar a taxa geral de erro. Amostra só de casos ruins (por risco) acha problemas, mas tem **viés** e não estima a população.
- **SLA**: acordo de nível de serviço com metas de **qualidade** (por exemplo, WER máxima) e de **prazo**.
- **CER**: igual à WER, contada em caracteres.
> Marcar "(Pausa.)" ou "(Palmas.)" **não fere** a fidelidade documental. A anotação editorial registra o evento e fica graficamente distinta da fala.
?E A supressão de hesitações sem valor informativo é incompatível com a fidelidade semântica da transcrição. :: É o que faz a degravação literal limpa, que preserva o sentido.
?E Em fluxo human in the loop, cada correção feita pelo revisor atualiza de imediato os parâmetros do modelo de reconhecimento. :: Os pesos só mudam em novo treinamento.
?C O alinhamento forçado associa um texto previamente disponível aos correspondentes instantes da gravação. :: Serve para gerar marcações de tempo e legendas.
?E A auditoria restrita a transcrições com baixa pontuação de confiança permite estimar, sem viés, a taxa de erros de todo o acervo. :: A amostra é enviesada. Seria necessária seleção aleatória.
?C Acordos de nível de serviço para degravação podem fixar, ao mesmo tempo, limite de erros e prazo máximo de entrega. :: SLA abrange qualidade e tempestividade.
?E Diante de trecho inaudível, cabe ao profissional completar a frase com a hipótese mais provável segundo o contexto, sem sinalização. :: O trecho deve ser sinalizado. Completar sem aviso atribui ao orador o que não se ouviu.
?C A conversão de "vossa excelência tem três minutos" em texto com o numeral conforme o padrão da Casa é operação de normalização. :: Normalização trata de números, siglas, abreviações e termos.
?C Na revisão em dupla, um segundo profissional confere o trabalho do primeiro, o que reduz erros não percebidos. :: Quatro olhos: mecanismo de controle de qualidade.
?E Em nome da clareza, o revisor pode substituir palavra imprecisa do orador por outra de sentido mais adequado. :: Altera o que foi dito. A intervenção se limita à forma, segundo a norma da Casa.
?C A inserção do sinal de crase e da pontuação na transcrição é decisão do redator, pois não corresponde a elemento pronunciado pelo orador. :: São marcas da escrita. Por isso, a escolha pode mudar o sentido e exige cuidado.

@ as-ia | IA no parlamento, proteção de dados e segurança | complemento do edital
## Aplicações em parlamentos
Transcrição de sessões, sumarização, indexação, busca, geração de atas, tradução, atendimento ao cidadão. A Câmara mantém o conjunto **Ulysses**, de ferramentas de IA para o processo legislativo.
## Busca semântica
- **Busca lexical**: casa palavras (TF-IDF, BM25). Falha com sinônimos.
- **Busca semântica**: compara **embeddings** de consulta e documentos, por proximidade de sentido.
- **Híbrida**: combina as duas. Útil quando o número exato do projeto também importa.
- **RAG** (geração aumentada por recuperação): busca trechos em uma base e os entrega ao LLM como contexto. **Reduz** alucinação e permite citar a fonte, mas **não a elimina**. Não altera os pesos do modelo.
## Sumarização
**Extrativa** copia as frases mais relevantes; **abstrativa** redige frases novas (mais fluente, com mais risco de erro). Métricas como ROUGE medem sobreposição de palavras, e não a verdade do conteúdo.
**Ata, sumário e nota taquigráfica**: a ata resume os trabalhos; a transcrição registra as falas por extenso. IA pode gerar minuta; a validação é humana.
## Modelos para o português
Multilíngues (cobrem várias línguas) e especializados, como o BERTimbau. Especializar tende a melhorar em termos locais e jurídicos.
## LGPD aplicada ao áudio
- Voz ligada a pessoa identificável é **dado pessoal**. Usada para **identificar** alguém de forma única, é dado **biométrico**, portanto **sensível**.
- O fato de a sessão ser pública não afasta a LGPD: valem **finalidade, adequação e necessidade**.
- O poder público trata dados para executar políticas e cumprir obrigação legal; o consentimento é só uma das bases.
- **Decisão automatizada** (art. 20): o titular pode pedir **revisão**. A lei não exige que ela seja feita por pessoa natural, trecho vetado em 2019.
## Direitos autorais (Lei 9.610/1998)
Autor é **pessoa física** criadora (art. 11). Textos de leis, atos oficiais e decisões judiciais **não são protegidos** (art. 8º, IV). Discursos em reuniões públicas podem ser **noticiados** na imprensa (art. 46, I, b).
## Segurança do pipeline
Criptografia em trânsito (TLS) e em repouso, controle de acesso pelo menor privilégio, trilha de auditoria, política de retenção, anonimização ou pseudonimização, e cuidado com o envio de áudio sigiloso a serviço externo. **Injeção de prompt**: instrução maliciosa escondida no conteúdo processado. **Deepfake** de voz: risco à autenticidade.
> **Anonimizado** deixa de ser dado pessoal, salvo se o processo puder ser revertido com esforços razoáveis. **Pseudonimizado** continua sendo dado pessoal.
?E O emprego de RAG elimina a possibilidade de alucinações, pois restringe o modelo a documentos oficiais. :: Reduz o risco, mas o modelo ainda pode interpretar ou combinar mal os trechos.
?C A busca semântica pode recuperar pronunciamentos sobre "reajuste do piso" mesmo que o documento use apenas "aumento do salário mínimo". :: Compara sentidos por embeddings, e não a coincidência de palavras.
?C A voz tratada tecnicamente para confirmar a identidade de uma pessoa constitui dado biométrico, classificado como dado pessoal sensível. :: LGPD, art. 5º, II.
?E Por serem públicas as sessões do plenário, os dados pessoais nelas mencionados não se submetem à LGPD. :: Mesmo dados de acesso público exigem respeito à finalidade, à boa-fé e ao interesse público (art. 7º, § 3º).
?E A sumarização extrativa caracteriza-se pela criação de frases novas que reescrevem o conteúdo original. :: Essa é a abstrativa. A extrativa seleciona trechos do original.
?C Dados pseudonimizados permanecem no âmbito de aplicação da LGPD. :: Com a informação adicional guardada à parte, a pessoa pode ser reidentificada.
?E Resumo de sessão gerado por IA substitui, para fins oficiais, a ata aprovada nos termos regimentais. :: É minuta ou apoio. A ata segue o Regimento e exige validação humana.
`);
