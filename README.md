# AcertiX • escolas públicas

Node 24. Execute `npm ci`, `npm test`, `npm run build` e `npm run dev`. Para gerar uma demonstração portátil sem credenciais, faça o build sem variáveis VITE e execute `python demo.py`. A saída fica no diretório superior.

## Roteiro
Use apenas dados fictícios. Como aluno, complete uma missão e peça uma dica. Como professor, registre uma melhoria. A coordenação revisa e a secretaria aprova. Confira o histórico como auditor. O seletor simula pessoas e os registros ficam no navegador. Os gráficos são ilustrativos.

## Implantação prevista
Em um projeto Supabase novo, aplique o SQL de supabase/migrations. Crie contas por convite no Auth e cadastre os vínculos em public.members pelo console administrativo. Use o UUID do Auth em id, identificadores UUID consistentes para network, school e class_id e nome legível em scope. Vercel usa Vite, dist, VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (chave publicável). Nunca use service_role no cliente. Entrar abre o modo institucional e o seletor desaparece.

Perfis 0 administrador da rede e 1 secretaria acompanham e aprovam na rede. 2 direção acompanha, propõe, revisa ou aprova na escola. 3 coordenação acompanha, propõe e revisa na escola. 4 professor acompanha e propõe na turma. 5 aluno registra conclusões próprias. 6 auditor consulta na rede. A aprovação exige revisão e três autores distintos. Eventos sem edição ou exclusão pelos usuários. O histórico não cobre acessos, exportações ou operações privilegiadas. Testes locais usam PGlite e simulam auth.uid().

## Limites da demonstração
Tutor por similaridade textual com respostas pré-escritas e leitura do navegador. Sem IA generativa, microfone ou Google Classroom. Conclusões declaradas pelo cliente não devem valer como avaliação oficial. Não há cadastro de redes pela interface. Antes de um piloto real, validar permissões e sessões na infraestrutura final, correção no servidor, privacidade de menores, retenção, acessibilidade, logs de acesso, recuperação, suporte, SLA e requisitos de cada edital. Sem certificação ou parceria oficial.

## Trilhas comerciais
Na entrada escolha o segmento. Gestão da rede abre a demonstração institucional anterior. Os cinco planos são hipóteses de preço, sem cobrança. O calendário é manual. O treino usa duas habilidades por segmento, com teste e verificação. O estimador Beta(1,1) prioriza a menor média posterior por habilidade. Repetições afetam essa estimativa, mas não acumulam XP adicional. Orientações pré-escritas por alternativa, sem modelo generativo. A trilha e o rascunho ficam no navegador, sem autenticação ou sincronização. Não usar para classificação oficial ou com dados reais.

## Idiomas e vozes
Abra /#idiomas ou use Idiomas no cabeçalho. Há quatro atividades iniciais em cada idioma. O aluno pode ouvir, repetir em velocidade reduzida, consultar a transcrição e ouvir a tradução. Cada acerto inédito vale 20 XP no idioma. Preferências e progresso ficam neste navegador. A interface e a correção são em português. Não há captura de microfone nem avaliação automática da fala.

Os MP3 são síntese neural local de frases autorais com [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), modelo Apache-2.0, via [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx). Nenhuma voz real é solicitada ao usuário. Para frases sem gravação, o navegador tenta a síntese de voz do aparelho, que pode ter outro timbre. Os identificadores de voz são pf_dora/pm_alex, af_heart/am_michael, ef_dora/em_alex e if_sara/im_nicola.

Para regenerar, instale ffmpeg e kokoro-onnx==0.6.1 e obtenha kokoro-v1.0.int8.onnx e voices-v1.0.bin da release model-files-v1.0 do kokoro-onnx. Depois execute `python tools/speech.py caminho/modelo.onnx caminho/voices.bin --replace`. Sempre regenere ao editar a ordem ou texto de scripts.mjs, questões ou exercícios. As posições representam os identificadores nos nomes dos arquivos. Em seguida execute npm test e npm run build. A versão HTML gerada por demo.py inclui os áudios para uso sem rede.

## Expressões regionais
Em Idiomas e vozes, abra Expressões regionais. A escolha é opcional, desativada por padrão e local ao navegador. Em aparelhos compartilhados, volte a Padrão para limpar a escolha. O vocabulário é uma lista fechada em accents.js, restrita ao incentivo e à revisão. Evite termos depreciativos, palavrões, julgamentos pessoais ou afirmações de identidade regional. Antes do uso escolar, valide repertório e pronúncia com docentes e falantes locais. A seleção altera as vinhetas, sem regravar o restante da aula. Os perfis sintetizados são experimentais e não representam todos os sotaques de uma UF.

A rota GET /api/region usa metadados de localização aproximada da Vercel apenas ao clicar em Sugerir pelo IP. A função não lê o endereço IP bruto, não grava localização e não usa APIs de terceiros. A infraestrutura pode processar dados de conexão conforme sua política. A UF pode estar incorreta em redes de operadora ou VPN. A sugestão exige confirmação. A versão estática e o HTML local permitem seleção manual. Revise privacidade e regras da rede antes de ativar o recurso em produção com menores.

## Importação da demonstração na Vercel

1. Abra [New Project](https://vercel.com/new), selecione a equipe de destino da AcertiX e importe o repositório existente `akin05pay/Acertix` usando a branch `main`.
2. Use a raiz do repositório, Node.js 24 e o nome sugerido `acertix-demo` se disponível. O vercel.json configura Vite, npm run build e a saída dist. Não é preciso definir variáveis de ambiente para a demonstração local ao navegador. Não adicione credenciais de produção.
3. Clique em Deploy e confira o domínio atribuído em Domains. Teste o domínio de produção em uma janela anônima antes de compartilhá-lo. Confira o acesso sem login, uma questão com áudio e o simulador. A sugestão de região precisa da função /api/region da Vercel.
4. Use somente dados fictícios. Noindex reduz indexação, mas não restringe acesso.
