# Contagem para 2027 🎆

Página de contagem decrescente de Ano Novo para projetar na TV numa festa.
Os convidados leem um código QR com o telemóvel e lançam fogos de artifício no ecrã da TV.

**Site:** https://bonamim.github.io/ano-novo-2027/

## Como usar na festa

1. Abre o site no browser da TV (ou num portátil ligado por HDMI) e toca em **Ligar som**.
2. Põe em **Ecrã inteiro** (ou instala como app).
3. Os convidados apontam a câmara do telemóvel ao **código QR** da TV e tocam no ecrã para lançar fogos.
4. Às 23:50, a contagem final arranca sozinha. Uma voz conta os últimos 10 segundos e à meia-noite há fogos.

Também dá para testar a qualquer hora com os botões **Simular o final** e **Simular as 23:50**.

## O que faz

- **Relógio** até à meia-noite de 1 de janeiro de 2027, hora local do aparelho.
- **Voz gravada** que conta os minutos finais e os últimos 10 segundos, sem depender da voz do aparelho.
- **Fogos reais** com estrondo grave, crepitar e eco.
- **Quatro línguas:** português (Portugal), português (Brasil), inglês e espanhol. A TV e cada telemóvel escolhem a sua.
- **Aldeia** onde se acende mais uma casa a cada minuto final.
- Os convidados escolhem **cor** e **forma** (bola, estrela, coração). Quantos mais fogos, maior o final à meia-noite.

## Privacidade

Cada aparelho que abre o site cria a **sua própria festa**, com um código secreto gerado no próprio aparelho.
Só entra na tua festa quem ler o QR code da **tua** TV. O botão **Novo código** gera um código novo e desliga os telemóveis atuais.

Os toques passam por servidores MQTT públicos gratuitos (EMQX e HiveMQ) e transportam apenas cor, forma e posição — nunca nomes nem mensagens.

## Técnico

Página estática, sem build. `index.html` + `som/` (voz e fogos) + `lib/` (MQTT e QR code) + service worker para funcionar offline depois da primeira abertura.
