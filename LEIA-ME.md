# Portfólio de jardinagem

Site estático (HTML/CSS/JS, sem build). Funciona direto no GitHub Pages.

## Publicar no GitHub Pages
1. No GitHub, crie um repositório **público** chamado `jardinagem` (se usar outro nome, o link muda; veja abaixo).
2. Envie todo o conteúdo desta pasta para a raiz do repositório (pelo site: *Add file → Upload files*).
3. Em *Settings → Pages*: Source = **Deploy from a branch**, Branch = `main`, pasta `/ (root)`. Salve.
4. Em ~1 minuto o site fica em `https://SEUUSUARIO.github.io/jardinagem/`.

## O QR Code nunca muda
O QR só guarda o endereço do site, não o conteúdo. Pode trocar fotos, textos e layout à vontade: quem tem o cartão sempre vê a versão mais recente.
O que **não pode mudar** é o endereço: não renomeie o repositório nem o usuário do GitHub.
Se o endereço for diferente de `https://hallanbr.github.io/jardinagem/`, gere o QR de novo **antes de imprimir**:
`python ferramentas/gerar_qrcode.py https://SEUUSUARIO.github.io/NOME-DO-REPO/`
Opção mais robusta: comprar um domínio próprio (ex.: nomedovoce.com.br) e apontar para o GitHub Pages; assim o QR sobrevive mesmo se você trocar de hospedagem.

## Seus dados (nome, WhatsApp, Instagram)
Edite `config.js`. Enquanto `whatsapp` estiver vazio, o botão fica escondido. Formato: `"5532999999999"`.

## Adicionar fotos
- Fácil: `python ferramentas/adicionar_fotos.py PASTA_COM_FOTOS jardins` (ou `manutencao`), depois ajuste os títulos em `fotos.json`.
- Manual: coloque a imagem em `fotos/` (até ~1600 px) e acrescente uma linha em `fotos.json`.
Depois faça commit/upload; o site atualiza sozinho em ~1 minuto.
