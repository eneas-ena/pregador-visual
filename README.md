# Pregador Visual

Púlpito digital para o iPad: sermão, hora, cronômetro e textos bíblicos numa só tela.

**Abrir o app:** https://eneas-ena.github.io/pregador-visual/

## Como funciona

- App feito em página web; pode ser instalado na tela inicial do iPad, iPhone ou Mac.
- Os dados ficam salvos no Supabase, por isso aparecem iguais em todos os aparelhos.

## Mapa mental da Videira (v2.21–2.22, só para o administrador por enquanto)

- Um sermão pode levar um mapa mental da Videira. O mapa chega pelo botão "Enviar ao Pregador Visual" da Videira, ou por um arquivo `.videira` escolhido no editor do sermão.
- No púlpito há três telas: **Só texto**, **Texto e mapa** (a tela inicial) e **Só mapa**. Nas duas com mapa, o passador abre e fecha os tópicos do mapa.
- O mapa é desenhado pela própria Videira (0.5.0 ou mais nova), dentro do Pregador; a ponte é o arquivo `mapa-videira.js`.
- Banco: coluna `mapa` em `pregador.sermoes` (arquivo `schema-v2.21.sql`).
- Telão (v2.22): abrir um tópico põe o mapa no telão; tocar num slide volta aos slides; na faixa de baixo, **Mapa | Slides** alterna e **◼** é a tela preta. O mapa vai ao projetor uma vez, sem as anotações do pregador; depois só o que está aberto. O projetor precisa estar na v2.22.1 ou mais nova (botão ↻ no canto dele).
- Slides fixos ao lado do texto aparecem só na tela **Só texto** (v2.22.1). Com dois aparelhos abertos, o telão obedece ao último que foi tocado; o outro fica quieto até ser tocado.

- Larguras (v2.23): a divisa do mapa (em "Texto e mapa") e a dos slides fixos têm uma alça para arrastar; toque duplo na alça volta ao tamanho padrão. A largura fica guardada no aparelho.

- Miniaturas dos slides (v2.24): 1280 px, nítidas para ler o texto bíblico no iPad. Os sermões antigos são refeitos sozinhos, aos poucos, ao abrir no púlpito. As miniaturas ficam só no aparelho.

## Observações

- O arquivo em `.github/workflows/` é uma tarefa automática que mantém o banco de dados ativo; não apague.
- O repositório `pregador` guarda a versão anterior deste app.

## Como publicar uma nova versão

1. Nesta página do repositório, clique em **Add file → Upload files**.
2. Arraste os arquivos novos, com os mesmos nomes dos antigos.
3. Clique em **Commit changes**.

Em um ou dois minutos a nova versão está no ar no mesmo endereço.

---
Desenvolvido por Bispo Enéas Araújo.
