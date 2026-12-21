# Pregador Visual

Púlpito digital para o iPad: sermão, hora, cronômetro e textos bíblicos numa só tela.

**Abrir o app:** https://eneas-ena.github.io/pregador-visual/

## Como funciona

- App feito em página web; pode ser instalado na tela inicial do iPad, iPhone ou Mac.
- Os dados ficam salvos no Supabase, por isso aparecem iguais em todos os aparelhos.

## Mapa mental da Videira (v2.21, só para o administrador por enquanto)

- Um sermão pode levar um mapa mental da Videira. O mapa chega pelo botão "Enviar ao Pregador Visual" da Videira, ou por um arquivo `.videira` escolhido no editor do sermão.
- No púlpito há três telas: **Só texto**, **Texto e mapa** (a tela inicial) e **Só mapa**. Nas duas com mapa, o passador abre e fecha os tópicos do mapa.
- O mapa é desenhado pela própria Videira (0.5.0 ou mais nova), dentro do Pregador; a ponte é o arquivo `mapa-videira.js`.
- Banco: coluna `mapa` em `pregador.sermoes` (arquivo `schema-v2.21.sql`).
- Ainda falta (etapa 3): mostrar o mapa no telão (projetor).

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
