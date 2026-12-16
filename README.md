# Portfólio de jardinagem — Hallan Martins

Acesse o site publicado no GitHub Pages:

**[https://hallanbr.github.io/jardinagem/](https://hallanbr.github.io/jardinagem/)**

O site apresenta trabalhos de jardinagem e paisagismo, com filtros por categoria e fotos ampliadas. É uma página estática em HTML, CSS e JavaScript, sem etapa de build.

## Contato pelo WhatsApp

O botão de contato abre uma conversa diretamente com Hallan pelo WhatsApp. O número é configurado em `config.js`, somente com código do país, DDD e número: `5531971099169`.

## Atualizar informações de contato

Edite `config.js`:

- `nome`, `slogan` e `frase` controlam os textos principais.
- `whatsapp` deve conter apenas números; deixe vazio para ocultar os botões.
- `instagram` é opcional, sem o caractere `@`.

## Adicionar ou editar fotos

1. Coloque as imagens na pasta `fotos/` (recomendado até aproximadamente 1600 px).
2. Edite `fotos.json`, adicionando ou alterando `arquivo`, `titulo` e `categoria` (`jardins` ou `manutencao`).
3. Envie as alterações para a branch `main`. O Pages publica automaticamente.

O script `ferramentas/adicionar_fotos.py` também pode ajudar a preparar novas imagens.

## GitHub Pages e endereço do QR Code

O site é publicado a partir da branch `main`, na pasta raiz (`/`). O endereço permanente é `https://hallanbr.github.io/jardinagem/`. Evite renomear o repositório ou a conta para manter o QR Code do cartão apontando para o site.

O arquivo `qrcode-cartao.svg` contém o QR Code do cartão. Se o endereço do site mudar, gere outro antes de imprimir:

```bash
python ferramentas/gerar_qrcode.py https://SEUUSUARIO.github.io/NOME-DO-REPO/
```
