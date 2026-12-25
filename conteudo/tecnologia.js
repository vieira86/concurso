MATERIA('tecnologia','Tecnologia da informação e dados','P1',String.raw`
@ ti-redes | Redes, internet e nuvem | pasta: Tecnologia da informação
## Conceitos
**Internet**: rede mundial pública. **Intranet**: rede privada que usa as **mesmas** tecnologias (TCP/IP, HTTP); pode existir sem internet. **Extranet**: extensão da intranet a parceiros. **VPN**: túnel criptografado sobre rede pública.
Alcance: PAN, **LAN** (local), MAN (cidade), **WAN** (longa distância). Topologias: estrela (nó central), anel, barramento, malha.
## Equipamentos
| Equipamento | Camada OSI | Função |
| Hub | 1 | Repete para todos |
| **Switch** | 2 | Encaminha pelo endereço **MAC** |
| **Roteador** | 3 | Liga redes diferentes pelo **IP** |
| Access point | 2 | Oferece Wi-Fi |
**OSI**: física, enlace, rede, transporte, sessão, apresentação, aplicação. **TCP/IP**: acesso à rede, internet, transporte, aplicação.
## Protocolos
| Protocolo | Para quê | Porta |
| HTTP / **HTTPS** | Páginas; o segundo com TLS | 80 / 443 |
| **SMTP** | **Enviar** e-mail | 25, 587 |
| **POP3** | Receber, em regra **baixando** | 110 |
| **IMAP** | Receber, mantendo **no servidor** e sincronizando | 143 |
| FTP | Arquivos | 20 e 21 |
| **DNS** | Traduz nome em IP | 53 |
| **DHCP** | Distribui IP automaticamente | 67 e 68 |
| SSH / Telnet | Acesso remoto **com** / **sem** criptografia | 22 / 23 |
**TCP**: orientado a conexão, garante entrega e ordem. **UDP**: rápido, sem garantia (voz e vídeo ao vivo).
**IPv4**: 32 bits, 4 números de 0 a 255. **IPv6**: 128 bits, 8 grupos **hexadecimais**. **MAC**: 48 bits, identifica a placa.
**URL**: protocolo://domínio/caminho. **Cabos**: par trançado, coaxial, **fibra óptica** (luz, imune a interferência eletromagnética).
## Nuvem (NIST)
| Modelo | Você administra | Exemplo |
| **IaaS** | Sistema operacional e aplicações | Máquina virtual |
| **PaaS** | Só a aplicação | Ambiente de desenvolvimento |
| **SaaS** | Só os dados e o uso | Microsoft 365, Gmail |
Implantação: pública, privada, comunitária, **híbrida**. Características: autosserviço sob demanda, amplo acesso, agrupamento de recursos, **elasticidade** rápida, serviço medido.
## Busca no Google
"aspas" (expressão exata), **-** (exclui), **site:** (em um domínio), **filetype:** (tipo de arquivo), **OR**. A busca consulta um **índice**, não a web ao vivo.
**Deep web**: tudo o que não é indexado (seu e-mail, por exemplo). **Dark web**: parte da deep web, acessível por programas como o Tor.
> Cadeado e HTTPS garantem **conexão cifrada**, não que o site seja honesto. Golpistas também têm certificado.
## Já cobrado em provas da Câmara
**VPN** (2026): cria **túnel cifrado** sobre a rede pública e dá acesso à rede da instituição como se o usuário estivesse nela. Protege os dados **no trajeto**; não torna o usuário anônimo diante de todos nem protege o computador contra vírus.
?E A existência de intranet pressupõe conexão com a internet. :: Usa as mesmas tecnologias, mas pode funcionar isolada.
?C O protocolo IMAP mantém as mensagens no servidor e sincroniza o acesso entre dispositivos. :: O POP3, em regra, baixa para o dispositivo.
?E O SMTP é o protocolo empregado na leitura de mensagens recebidas. :: SMTP envia. POP3 e IMAP recebem.
?E No modelo SaaS, o cliente administra o sistema operacional dos servidores. :: Isso ocorre no IaaS.
?C O switch encaminha quadros com base em endereços MAC, enquanto o roteador interliga redes com base em endereços IP. :: Camadas 2 e 3 do modelo OSI.
?E A pesquisa por ata -comissão retorna páginas que contenham obrigatoriamente os dois termos. :: O hífen exclui páginas com "comissão".
?C A VPN permite o acesso remoto à rede da instituição por meio de canal cifrado sobre a internet. :: Tunelamento com criptografia.
?E O uso de VPN dispensa antivírus, pois os arquivos recebidos pelo túnel são verificados automaticamente. :: Ela protege a comunicação, e não verifica conteúdo malicioso.

@ ti-navegadores | Navegadores: Chrome, Edge e Firefox | pasta: Tecnologia da informação
| | Chrome | Edge | Firefox |
| Fabricante | Google | Microsoft | Mozilla |
| Base | **Chromium** (motor Blink) | **Chromium** (Blink) | Motor **Gecko**, código aberto |
| Janela privada | Anônima, **Ctrl+Shift+N** | InPrivate, **Ctrl+Shift+N** | Privativa, **Ctrl+Shift+P** |
| IA integrada | Gemini | Copilot | Painel lateral com chatbots à escolha |
| Exclusivos lembrados em prova | Lens, grupos de guias | Leitura avançada, Coleções, guias verticais, tela dividida | Contêineres, proteção contra rastreamento |
Extensões do Chrome funcionam no Edge, por causa da base comum.
## Navegação privada
**Não guarda** no aparelho, ao fechar: histórico, cookies, dados de formulários. **Guarda**: **downloads** e **favoritos**. **Não esconde** a navegação do provedor, do empregador nem dos sites, e **não protege** contra vírus.
## Atalhos comuns
| Atalho | Ação |
| Ctrl+T / Ctrl+W | Abre / fecha guia |
| **Ctrl+Shift+T** | **Reabre** guia fechada |
| Ctrl+N | Nova janela |
| Ctrl+H / Ctrl+J | Histórico / downloads |
| Ctrl+D | Adiciona aos favoritos |
| Ctrl+F | Localiza na página |
| **F5** / **Ctrl+F5** | Atualiza / atualiza **ignorando o cache** |
| Ctrl+Shift+Delete | Limpa dados de navegação |
| Ctrl+P | Imprime |
| Shift+Esc | Gerenciador de tarefas (Chrome e Edge) |
Clique em link: **Ctrl** abre em nova guia; **Shift**, em nova janela; **Alt** baixa (Chrome).
## Termos
- **Cache**: cópias locais para acelerar. **Cookies**: arquivos com preferências e sessão; não são vírus. Cookies **de terceiros** rastreiam entre sites.
- **Sincronização**: exige login; leva favoritos, senhas e histórico a outros dispositivos.
- **Extensões** ampliam funções e podem acessar dados: verifique as permissões.
- **Erros HTTP**: 404 (não encontrado), 403 (proibido), 500 (erro do servidor).
> Limpar o **histórico** não apaga **favoritos** nem arquivos **baixados**.
?E Arquivos baixados em janela anônima são apagados automaticamente ao final da sessão. :: Downloads e favoritos permanecem.
?C O Microsoft Edge e o Google Chrome compartilham a base Chromium, o que permite ao primeiro instalar extensões da loja do segundo. :: Mediante permissão do usuário.
?E A navegação anônima impede que o provedor de acesso identifique os sites visitados. :: Só evita o registro local.
?E No Mozilla Firefox, a janela privativa é aberta com Ctrl+Shift+N. :: É Ctrl+Shift+P. No Firefox, Ctrl+Shift+N reabre a janela fechada.
?C A combinação Ctrl+Shift+T reabre a última guia fechada nos principais navegadores. :: Vale para Chrome, Edge e Firefox.
?E A navegação anônima impede que o provedor de internet e os sites visitados identifiquem o acesso. :: Só evita registrar localmente histórico, cookies e formulários.

@ ti-office | Microsoft 365, Teams, Meet e e-mail | pasta: Tecnologia da informação
## Word
- Guias: Arquivo, Página Inicial, Inserir, Desenhar, Design, **Layout** (margens, orientação, colunas, quebras), **Referências** (sumário, notas, citações), Correspondências (mala direta), **Revisão** (controlar alterações, comentários, comparar), Exibir.
- **Estilos** permitem gerar **sumário automático**. **Quebra de seção** permite formatação diferente em partes do documento.
- Em português: Ctrl+**N** negrito, Ctrl+**I** itálico, Ctrl+**S sublinha**, Ctrl+**B salva**, Ctrl+**L** localiza, Ctrl+**U** substitui, Ctrl+**T** seleciona tudo, Ctrl+**O** novo, Ctrl+**A** abre, Ctrl+E centraliza, Ctrl+J justifica.
- Seleção: 2 cliques na palavra, 3 no parágrafo.
- Extensões: **.docx**, .docm (macros), .dotx (modelo). Exporta em PDF e abre PDF para edição.
- Recursos na web: **Ditar** e **Transcrever**, coautoria, histórico de versões.
## Excel
- Fórmula começa com **=**. Precedência: parênteses, percentual, potência, multiplicação e divisão, soma e subtração. **&** junta textos.
- **Referências**: relativa (A1), absoluta (**$A$1**), mista ($A1, A$1). Ao copiar, só muda o que não tem cifrão. **:** intervalo; **;** união.
- Funções: SOMA, MÉDIA, MED, MODO, MÁXIMO, **SE**, **CONT.SE**, CONT.VALORES, **SOMASE**, SEERRO, **PROCV**, **PROCX**, ÍNDICE e CORRESP, HOJE, ARRED.
- **PROCV** procura só na **primeira coluna** do intervalo e devolve da direita; **PROCX** busca em qualquer direção.
- **Tabela dinâmica** resume dados. Também: filtro, validação, formatação condicional, congelar painéis, **atingir meta**.
- Erros: #DIV/0!, #N/D (não encontrou), #REF! (referência inválida), #NOME?, #VALOR!, ##### (coluna estreita).
## PowerPoint
**Transição** é entre slides; **animação** é de objetos no slide. **Slide mestre** padroniza. **F5** inicia do começo; **Shift+F5**, do slide atual. **Modo do apresentador** mostra anotações. Extensões .pptx, .ppsx (abre em exibição), .potx.
## OneDrive
Armazenamento em nuvem com sincronização, compartilhamento com permissão (exibir ou editar), histórico de versões e **Arquivos sob Demanda** (nuvem: só on-line; visto verde: disponível no aparelho).
## Teams e Meet
| Teams | Meet |
| Equipes e **canais** (padrão, privados, compartilhados), chat, arquivos no **SharePoint** (canal) e no OneDrive (chat) | Reuniões por link ou código, no navegador, sem instalar |
| Reunião com gravação, transcrição, salas simultâneas, sala de espera (lobby) | Grade, levantar a mão, legendas, apresentar tela; gravação em planos pagos |
| Integra o Microsoft 365 | Integra o Google Agenda e o Gmail |
No Meet gratuito, reuniões com 3 ou mais pessoas têm limite de tempo (60 minutos) e até 100 participantes.
## E-mail
- **Webmail**: pelo navegador. **Cliente**: programa instalado (Outlook, Thunderbird), que permite trabalho **off-line**.
- **Para**, **Cc** (cópia visível), **Cco** (cópia oculta). **Responder a todos** alcança Para e Cc, **não** os Cco.
- **Encaminhar** leva os anexos; **Responder**, em regra, não.
- Gmail: marcadores, **modo confidencial**, desfazer envio (até 30 segundos), anexo de até **25 MB** (acima disso, link do Drive).
> No Word em português, **Ctrl+S sublinha** e **Ctrl+B salva**. A banca conta com o hábito do inglês.
?E No Word em português, em sua configuração padrão, Ctrl+S salva o documento. :: Ctrl+S sublinha. Salvar é Ctrl+B.
?C Ao copiar a fórmula =A1*$B$1 da célula C1 para C2, obtém-se =A2*$B$1. :: A1 é relativa; $B$1 é absoluta.
?E No Excel, o resultado de =2+3*4^2 é 80. :: 4^2 = 16; 3*16 = 48; 2+48 = 50.
?E Quem recebe mensagem em cópia oculta terá seu endereço incluído quando outro destinatário usar "Responder a todos". :: Os endereços em Cco não são visíveis para os demais.
?C No PowerPoint, o efeito aplicado à passagem de um slide para outro denomina-se transição. :: Animação é aplicada a objetos.
?C No Teams, arquivos compartilhados em um canal padrão ficam armazenados no SharePoint. :: Os de chat ficam no OneDrive de quem compartilhou.

@ ti-seguranca | Segurança da informação | Gran: Tecnologia da Informação, segurança (aulas 1 a 7)
## Propriedades
**C**onfidencialidade (só autorizados acessam), **I**ntegridade (sem alteração indevida), **D**isponibilidade (acessível quando preciso), mais **autenticidade** e **não repúdio** (irretratabilidade).
## Malware
| Tipo | Marca |
| **Vírus** | Precisa de **hospedeiro** e de **execução** |
| **Worm** | Autônomo; propaga-se pela **rede**, sem hospedeiro |
| **Trojan** | Parece legítimo; não se replica |
| **Ransomware** | Cifra dados e exige resgate |
| **Spyware** | Espiona: keylogger (teclado), screenlogger (tela), adware |
| **Bot / botnet** | Máquina zumbi, controlada a distância |
| **Rootkit** | Esconde a invasão |
| **Backdoor** | Porta para retorno |
| Vírus de **macro** | Em documentos do Office |
## Golpes
- **Phishing**: isca por mensagem ou site falso. **Spear phishing**: alvo específico. **Vishing** (voz), **smishing** (SMS).
- **Pharming**: **redireciona** para site falso, alterando DNS ou arquivo hosts, mesmo com o endereço digitado certo.
- **Engenharia social**: manipula a pessoa. **DDoS**: derruba a **disponibilidade**. **Força bruta**: tenta senhas. **Spoofing**: falsifica origem.
## Proteção
- **Antivírus**: por assinatura, heurística e comportamento.
- **Firewall**: filtra o **tráfego** conforme regras. **Não** remove vírus.
- **Antispyware**, **antispam**, **IDS** (detecta) e **IPS** (impede).
- **Autenticação** multifator: algo que você **sabe**, **tem** ou **é**. Dois segredos do mesmo tipo não contam como MFA.
- Atualizações, menor privilégio, senhas longas e únicas.
## Criptografia
**Simétrica**: uma chave (AES), rápida. **Assimétrica**: par de chaves (RSA). Para **sigilo**, cifra-se com a **pública do destinatário**. **Assinatura digital**: usa a **privada do remetente** sobre o **hash** e garante autenticidade, integridade e não repúdio, **não sigilo**. **Hash**: resumo de mão única. **Certificado**: liga a chave pública a uma identidade (ICP-Brasil).
## Backup
| Tipo | Copia | Restauração |
| **Completo** | Tudo | Só ele |
| **Incremental** | O que mudou desde o **último backup** de qualquer tipo | Completo + **todos** os incrementais |
| **Diferencial** | O que mudou desde o último **completo** | Completo + **último** diferencial |
Regra **3-2-1**: 3 cópias, 2 mídias, 1 fora do local. **Sincronizar não é fazer backup**: a exclusão se propaga. **RPO**: perda de dados tolerável. **RTO**: tempo tolerável para voltar.
> Vírus precisa que alguém execute o arquivo; worm, não. Pharming mexe no caminho; phishing, na pessoa.
## Vocabulário de risco
**Ativo** (o que tem valor), **vulnerabilidade** (a fraqueza), **ameaça** (o que pode explorá-la), **ataque** (a tentativa concreta), **risco** (probabilidade e impacto).
Controle **físico** (catraca, sala trancada, mesa limpa) também é segurança da informação.
## Ferramentas parecidas
| Ferramenta | Faz |
| **Firewall** tradicional | Filtra por IP, porta e protocolo (camadas 3 e 4) |
| **Proxy** | Intermedeia na camada de aplicação, filtra conteúdo e faz cache |
| **Sandbox** | **Executa** o suspeito em ambiente isolado |
| **Quarentena** | Isola **sem executar** |
| **Honeypot** | Armadilha que simula sistema para atrair atacante |
| **Hardening** | Reduz a superfície de ataque: desativa serviços, aplica correções |
## Mais pragas e golpes
**Hijacker** (muda a página inicial do navegador), **RAT** (cavalo de Troia com controle remoto), **sniffer** (captura pacotes; também tem uso legítimo), **man-in-the-middle** (intercepta entre dois pontos), **hoax** (boato). **DoS** parte de uma origem; **DDoS**, de muitas. **Spam** não é malware, embora possa transportá-lo. Pagar resgate **não garante** a devolução.
## Certificação
Na **ICP-Brasil**: a **AC-Raiz** está no topo; a **AC** emite e **revoga** certificados; a **AR** identifica o interessado e **não emite**. O certificado liga a **chave pública** ao titular. **HTTPS** autentica o site e cifra o canal, mas não atesta que o site é honesto. **Esteganografia** oculta a existência da mensagem; **criptografia** oculta o conteúdo.
?E O worm necessita de arquivo hospedeiro para se propagar. :: Essa é a característica do vírus.
?C No pharming, o usuário pode ser levado a site fraudulento mesmo tendo digitado corretamente o endereço. :: A resolução do nome (DNS ou hosts) foi alterada.
?E A assinatura digital assegura a confidencialidade do documento assinado. :: Garante autenticidade, integridade e não repúdio.
?C A restauração a partir de backup diferencial requer o último backup completo e o último diferencial. :: No incremental, são necessários todos os posteriores ao completo.
?E O firewall elimina arquivos infectados armazenados no computador. :: Ele filtra tráfego. Quem remove é o antivírus.
?E Exigir senha e, em seguida, PIN caracteriza autenticação multifator. :: São dois fatores do mesmo tipo (conhecimento).
?E Na ICP-Brasil, compete à autoridade de registro emitir e revogar certificados digitais. :: A AR identifica e encaminha. Quem emite e revoga é a autoridade certificadora.
?C O sandbox permite executar arquivo suspeito em ambiente isolado, sem comprometer o sistema principal. :: Diferente da quarentena, em que o arquivo não é executado.
?E A presença de HTTPS e do cadeado no navegador garante que o site não é fraudulento. :: Indica canal cifrado e certificado válido. Sites de phishing também usam HTTPS.
?E Spam é um tipo de vírus que se propaga por correio eletrônico. :: É mensagem não solicitada. Pode levar malware, mas não é malware.

@ ti-ia | Inteligência artificial e ética digital | Gran: Tecnologia da Informação, inteligência artificial (aulas 7 a 33)
## Camadas
**IA** contém **aprendizado de máquina**, que contém **aprendizado profundo** (redes neurais com muitas camadas), que contém boa parte da **IA generativa**.
## Tipos de aprendizado
| Tipo | Dados | Tarefas | Exemplos |
| **Supervisionado** | **Rotulados** | Classificação (categoria), regressão (número) | Árvore de decisão, regressão, SVM, KNN |
| **Não supervisionado** | Sem rótulo | Agrupamento, redução de dimensão, associação | **K-means**, PCA, Apriori |
| **Por reforço** | Interação com **recompensa** | Política de ações | Jogos, robótica |
Há ainda o **semissupervisionado** e o **autossupervisionado** (o rótulo sai do próprio dado, como prever a próxima palavra).
**KNN** é supervisionado; **K-means**, não. **Overfitting**: decora o treino e falha no novo. **Underfitting**: simples demais.
**Métricas**: acurácia (acertos no total), **precisão** (dos que marquei como positivos, quantos eram), **revocação** (dos positivos reais, quantos achei), F1 (média harmônica).
## IA generativa
- **LLM**: prevê o próximo **token** com base em contexto; arquitetura **Transformer**, com atenção. Não "consulta a verdade".
- **Alucinação**: resposta plausível e falsa. **Janela de contexto**: quanto o modelo considera por vez. **Temperatura**: maior, mais variação.
- **RAG**: recupera documentos e gera com base neles. **Fine-tuning**: ajusta os pesos. **Agentes**: planejam e usam ferramentas.
- Imagens: modelos de **difusão**, GANs.
## Engenharia de prompts
| Técnica | O que é |
| **Zero-shot** | Sem exemplo |
| **Few-shot** | Com alguns exemplos |
| **Cadeia de pensamento** | Pede raciocínio em etapas |
| **Papel (persona)** | Define o ponto de vista |
Bom prompt: contexto, tarefa, formato, restrições e exemplos. Prompt **não treina** o modelo.
## Ética no serviço público
- **Viés algorítmico**: vem dos dados, do desenho ou do uso. **Explicabilidade**, transparência, supervisão humana, responsabilização.
- Não inserir dados pessoais ou sigilosos em ferramenta não autorizada. Conferir fontes. A **responsabilidade** pelo ato é do agente, não da ferramenta.
- **Governo digital** (Lei 14.129/2021): serviço digital, dados abertos, interoperabilidade, linguagem clara. **Marco Civil da Internet** (Lei 12.965/2014): neutralidade, privacidade, guarda de registros.
O marco legal da IA (PL 2.338/2023) não está citado no edital. Confirme o andamento antes de usá-lo na discursiva.
> Few-shot dá exemplos **no prompt**; não é novo treinamento. A banca pode dizer que ele "atualiza os pesos": errado.
## IA no serviço público
- **IA responsável** (ciclo de vida ético, legal e com governança) não é sinônimo de **IA explicável** (capacidade de justificar a saída).
- **Transparência** não é só abrir código: inclui dizer que há IA, que dados usa, como decide, manter **registros** e permitir **contestação**. Modelo opaco pode ser usado com explicações auxiliares, mas pede mais cuidado.
- **Avaliação de impacto vem antes** da implantação e segue depois dela.
- Dados diversos **reduzem**, mas não eliminam, o viés. É preciso medir e auditar.
- **Deepfake** inclui vídeo, **áudio** e imagem: tema sensível para o registro de sessões.
- Mostrar links **não é** explicar o raciocínio do modelo.
## Generativa e discriminativa
**Discriminativa** classifica ou estima (é spam?). **Generativa** cria conteúdo. **GAN**: um **gerador** e um **discriminador** treinados em competição. **RLHF**: ajuste do modelo com avaliação **humana**. **One-shot**: um exemplo no prompt.
?E O algoritmo k-means é exemplo de aprendizado supervisionado para classificação. :: É não supervisionado, para agrupamento.
?C No aprendizado por reforço, o agente aprimora suas decisões a partir de recompensas e penalidades recebidas do ambiente. :: É a definição da técnica.
?E O fornecimento de exemplos no prompt (few-shot) altera os parâmetros do modelo de linguagem. :: Atua apenas no contexto daquela interação.
?C Modelos de linguagem podem gerar informações falsas com aparência de verossimilhança. :: É a alucinação.
?E Decisão administrativa apoiada em sistema de IA transfere ao fornecedor do sistema a responsabilidade do agente público. :: A responsabilidade do agente permanece.
?C Um modelo que apresenta ótimo desempenho nos dados de treinamento e fraco em dados novos sofre de overfitting. :: Falta capacidade de generalização.
?E IA responsável e IA explicável são expressões equivalentes. :: Explicabilidade é um dos atributos. Responsável abrange ética, governança e prestação de contas.
?C Nas redes generativas adversárias, um componente gera amostras e outro avalia se elas parecem reais. :: Gerador e discriminador.
?E A avaliação do impacto social de sistema de IA no serviço público deve ocorrer apenas após sua implantação. :: Deve ser prévia e contínua.
?C Modelos de linguagem autorregressivos geram texto token a token, condicionando cada escolha aos tokens anteriores. :: Tema cobrado na prova da Câmara de 2026.

@ ti-ml | Aprendizado de máquina: treino, avaliação e algoritmos | Gran: Tecnologia da Informação, inteligência artificial (aulas 7 a 24)
## A base de dados
Linhas são **registros**; colunas, **atributos**. O **rótulo** ou alvo é o que se quer prever. Tem rótulo no treino: supervisionado. Não tem: não supervisionado.
| Situação | Tarefa |
| O deputado votará sim ou não? | **Classificação** |
| Quantos minutos durará a sessão? | **Regressão** |
| Que grupos de discursos se parecem? | **Agrupamento** |
| Que temas aparecem juntos? | **Associação** (suporte, confiança) |
Agrupamento **não dá nome** aos grupos: quem interpreta é o analista. **Regressão logística**, apesar do nome, é usada para **classificar**.
## Treino, validação e teste
**Treino** ajusta os parâmetros. **Validação** escolhe a configuração. **Teste** avalia com dados **nunca vistos**. **Validação cruzada** alterna as partes. **Época** é uma passagem completa pelo treino.
| | Erro no treino | Erro no teste | Viés | Variância |
| **Underfitting** | Alto | Alto | **Alto** | Baixa |
| **Overfitting** | Baixo | Alto | Baixo | **Alta** |
**Contra overfitting**: mais dados, modelo mais simples, regularização, parada antecipada, poda de árvore.
Aqui, **viés** é erro por simplificação; na ética, é tratamento discriminatório. Leia o contexto.
## Avaliar um classificador
Exemplo criado para este site: um detector marcou **10** trechos como "inaudíveis". **8** estavam mesmo; havia **16** inaudíveis ao todo.
- **Precisão** = 8 / 10 = **80%** (do que marcou, quanto acertou).
- **Revocação** = 8 / 16 = **50%** (do que existia, quanto achou).
- **Acurácia** engana com classes desbalanceadas: se só 1% das falas tem erro, quem disser "nunca há erro" acerta 99%.
## Algoritmos em uma linha
| Algoritmo | Ideia |
| **Árvore de decisão** | Perguntas em sequência; fácil de explicar |
| **Random forest** | Muitas árvores votam; reduz variância |
| **KNN** | Olha os k vizinhos mais próximos |
| **Naive Bayes** | Probabilidade, supondo atributos independentes |
| **SVM** | Fronteira com a maior margem |
| **K-means** | k grupos em torno de centroides; você informa o k |
| **DBSCAN** | Grupos por densidade; acha ruído; dispensa o número de grupos |
| **PCA** | Reduz dimensões |
## Reforço
**Agente** age no **ambiente**, observa o **estado**, recebe **recompensa**. **Política** diz que ação tomar; **função de valor** estima a recompensa **futura**. Dilema: **explorar** o novo ou **aproveitar** o que já funciona.
> K-means exige o número de grupos; DBSCAN, não. KNN usa rótulo; K-means, não.
?E A regressão logística destina-se à previsão de valores numéricos contínuos. :: Apesar do nome, é usada em classificação.
?C Modelo com alto viés e baixa variância tende ao subajuste. :: É o underfitting: simples demais.
?E O conjunto de teste deve ser usado para ajustar os parâmetros do modelo durante o treinamento. :: O teste avalia com dados não vistos. Usá-lo no ajuste contamina a medida.
?C Se um classificador marca 20 itens como positivos e 15 deles o são de fato, sua precisão é de 75%. :: 15 / 20.
?E Acurácia de 99% comprova bom desempenho do classificador, ainda que as classes sejam muito desbalanceadas. :: Pode bastar prever sempre a classe majoritária.
?C No aprendizado por reforço, a política mapeia estados em ações. :: A função de valor, por sua vez, estima recompensas futuras.
?E O DBSCAN requer a definição prévia do número de grupos. :: Quem requer é o k-means.
@ ti-dados | Dados, gráficos e storytelling | Gran: Tecnologia da Informação, dados, gráficos e storytelling
## Do dado ao conhecimento
**Dado** (registro bruto), **informação** (dado com contexto), **conhecimento** (informação aplicada).
- **Estruturados** (tabela), **semiestruturados** (JSON, XML), **não estruturados** (áudio, vídeo, texto livre).
- **Atributos**: qualitativo **nominal** (partido, UF), qualitativo **ordinal** (escolaridade), quantitativo **discreto** (número de votos), quantitativo **contínuo** (tempo de fala).
- **Dimensão** descreve (por quê, onde, quando); **métrica** ou medida quantifica.
- **Transformação**: limpeza, deduplicação, padronização, tratamento de ausentes, agregação, normalização. **ETL**: extrair, transformar, carregar. **ELT**: carrega antes de transformar.
- **Qualidade**: completude, exatidão, consistência, atualidade, unicidade.
## Medidas
**Média** é sensível a valores extremos; **mediana**, não. **Moda**: o mais frequente. **Desvio padrão**: dispersão. **Correlação não é causalidade**.
## Qual gráfico
| Pergunta | Gráfico |
| Comparar categorias | **Barras** (eixo desde zero) |
| Evolução no tempo | **Linhas** |
| Distribuição de variável **contínua** | **Histograma** (barras **juntas**, faixas) |
| Relação entre duas numéricas | **Dispersão** |
| Resumo da distribuição e extremos | **Box plot** |
| Partes de um todo, poucas | Pizza ou barra empilhada |
**Box plot**: mínimo, **Q1**, **mediana**, **Q3**, máximo e *outliers*. A caixa tem os **50% centrais**: amplitude interquartil = Q3 - Q1. Extremos: além de **1,5 x IQR**. A linha da caixa é a **mediana**, não a média.
## Princípios de visualização
Clareza, proporção **dado-tinta** (Tufte: elimine o que não informa), hierarquia, contexto, cor com função, acessibilidade. **Gestalt**: proximidade, semelhança, fechamento, continuidade. **Atributos pré-atentivos**: cor, tamanho, posição.
Erros: eixo truncado em barras, 3D, pizza com muitas fatias, excesso de cor.
## Ferramentas
| Ferramenta | Lembre |
| **Power BI** (Microsoft) | **Power Query** (transforma, linguagem M), **DAX** (medidas), Desktop e Serviço |
| **Tableau** (Salesforce) | Arrastar e soltar, dimensões e medidas, *stories* |
| **Data Studio** (Google) | Gratuito, na web, conecta com Planilhas e BigQuery. Foi chamado de Looker Studio; o edital usa "Data Studio" |
**Painel (dashboard)** monitora em uma tela; **relatório** detalha.
## Storytelling
Contexto, conflito, resolução. Conheça o público, defina uma **ideia central**, escolha o visual adequado, elimine a saturação, focalize a atenção e **chame à ação** (Cole Knaflic). Título que diz a conclusão ajuda mais que título descritivo. Narrativa não autoriza distorcer o dado.
> Histograma e barras **não são iguais**: no histograma, as barras se tocam e a ordem é fixa, porque o eixo é numérico contínuo.
## Formatos e metadados
**CSV**: tabela em texto. **JSON e XML**: semiestruturados. **Parquet**: gravação **por coluna**, com compressão, para grandes volumes. **Metadado**: dado sobre o dado (data, duração, orador, formato). Guardar áudio em banco relacional **não o torna estruturado**.
## Preparar os dados
| Técnica | O que faz |
| **Normalização** min-max | Leva ao intervalo de **0 a 1**: (x - mín) / (máx - mín) |
| **Padronização** (z) | **Média 0 e desvio 1**: (x - média) / desvio |
| **Discretização** | Número vira faixa |
| **One-hot** | Categoria vira colunas de 0 e 1 |
| **Imputação** | Preenche ausente com média, mediana, moda ou estimativa |
Preencher tudo com **zero** não é solução geral. **Ausência**: ao acaso completo (MCAR), explicada por outra variável (MAR) ou ligada ao próprio valor ausente (MNAR), a mais difícil. Para **categoria**, use moda, não média.
## Frequência e box plot na prática
**Rol**: dados em ordem, com repetições. **Relativa acumulada** termina em **100%**. A **descritiva** resume o observado; a **inferencial** conclui sobre a população.
Exemplo criado para este site: Q1 = 10 e Q3 = 18 minutos de fala. IQR = 8; limites: 10 - 12 = **-2** e 18 + 12 = **30**. Uma fala de 34 minutos é *outlier*. O **bigode** vai até o **último dado dentro do limite**, e não até o limite. *Outlier* é dado válido até prova em contrário.
## Mais gráficos
**Pareto** (poucas causas, maior parte do efeito), **treemap** (áreas proporcionais), **mapa de calor** (intensidade por cor), **Gantt** (cronograma), **Ishikawa** (causas).
## BI
- **Data warehouse**: dados **tratados e integrados**. **Data lake**: dados **brutos**. São complementares.
- **Power BI Desktop** cria; **Serviço** publica na nuvem; **Report Server** publica em servidor local; **Mobile** consome.
- **Drill down** detalha; **drill up** resume.
- **Extração** copia os dados; **conexão ao vivo** consulta a fonte.
- **Storytelling** une **dados, narrativa e visual**. Vem depois da análise **exploratória**, que descobre; a **explanatória** comunica.
?E Para representar a distribuição do tempo de fala dos oradores em faixas contínuas, o gráfico mais adequado é o de linhas. :: O adequado é o histograma. Linhas mostram evolução.
?C No box plot, a linha interna da caixa representa a mediana. :: E a caixa vai do primeiro ao terceiro quartil.
?E A forte correlação entre duas variáveis em um gráfico de dispersão comprova que uma causa a outra. :: Correlação não implica causalidade.
?C A gravação de uma sessão em áudio é exemplo de dado não estruturado. :: Não segue esquema de linhas e colunas.
?E Em um conjunto com valores extremos, a média é medida de tendência central mais robusta que a mediana. :: A mediana é a mais robusta.
?E No Power BI, o Power Query destina-se à criação de medidas em linguagem DAX. :: Power Query transforma dados com a linguagem M. Medidas usam DAX.
?C A normalização min-max reescala os valores para o intervalo entre 0 e 1. :: A padronização é que leva a média 0 e desvio 1.
?E Arquivo JSON é exemplo de dado estruturado, por seguir esquema tabular rígido. :: É semiestruturado: pares de chave e valor, com hierarquia flexível.
?E No box plot, os bigodes estendem-se sempre até 1,5 vez o intervalo interquartil. :: Param no último dado dentro desse limite.
?E A operação de drill down agrega os dados em nível mais resumido. :: Drill down detalha. Drill up resume.
?C O data lake armazena dados em estado bruto, ao passo que o data warehouse mantém dados tratados e integrados. :: São soluções complementares.
?E Dados não estruturados são mais simples de consultar e de manipular que os estruturados. :: É o contrário: faltam-lhes esquema e campos definidos.
`);
