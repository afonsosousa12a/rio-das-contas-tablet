RIO DAS CONTAS — SITE DO TABLET (CORREÇÃO PARA TÚNEL HTTPS)

Publique TODOS os arquivos deste pacote na raiz do repositório GitHub Pages, substituindo os de mesmo nome. Esta atualização remove a indicação de destino de rede local do fetch, pois agora a conexão usa o endereço HTTPS público do Cloudflare Tunnel.

No tablet, em Configurar computador, informe o endereço HTTPS trycloudflare gerado pelo cloudflared e mantenha a chave já salva. No computador, mantenha o Flask e o cloudflared abertos durante a sincronização.

IMPORTANTE: não limpe os dados do site, não apague armazenamento, não desinstale o Chrome e não substitua o banco fabrica.db. A atualização dos arquivos do site não apaga os registros locais do tablet (IndexedDB).

O endereço Quick Tunnel pode mudar quando o cloudflared for encerrado e iniciado novamente. Se mudar, atualize o endereço nas configurações do tablet.
