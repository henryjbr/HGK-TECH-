# HGKTECH — Site institucional

## Abrir no Windows

1. Se recebeu o ZIP, clique com o botão direito e escolha **Extrair tudo**.
2. No VS Code, escolha **Arquivo → Abrir Pasta** e selecione a pasta **HGKTECH** que contém index.html.
3. Pressione **F5** para abrir no Microsoft Edge com a configuração incluída. Também pode abrir index.html com dois cliques em qualquer navegador.
4. Salve suas mudanças com Ctrl+S e atualize a página com Ctrl+R.

O site é estático. Não precisa de npm, servidor, banco de dados ou extensões para funcionar. Os links externos, incluindo o WhatsApp, precisam de internet.

## Onde editar

- **index.html** contém a capa, a navegação, as seções, os diálogos e o formulário.
- **site.css** define cores, tipografia e layout. As regras finais ajustam o visual e as telas menores.
- **hero.js** desenha as argolas em WebGL e anima as ondas e partículas na capa e na área de contato. Os dois botões de pausa controlam as animações do site. A capa usa borromeanos.webp quando o 3D não está disponível.
- **site.js** controla a navegação, a busca, o guia, os exemplos e o formulário do WhatsApp. Os serviços ficam em data e as entregas em plans. Mantenha a mesma ordem nas duas listas.
- A lista **blocks** em site.js define quais elementos aparecem e desaparecem com a rolagem. As durações ficam na regra **.reveal** em site.css. O modo de movimento reduzido mantém o conteúdo visível sem as transições.
- **PNG e WebP** são as imagens e marcas. Mantenha os nomes dos arquivos ao substituir imagens.
- **regular.ttf e title.ttf** são as fontes locais. Preserve a licença OFL.txt.

## Contato e publicação

Para alterar o WhatsApp, pesquise por 5511982499029 em todo o projeto com Ctrl+Shift+F. Atualize também o telefone formatado em index.html. O formulário prepara uma mensagem para o visitante revisar e enviar no WhatsApp.

A edição local não altera o site publicado. Para outra hospedagem estática, coloque index.html, site.css, site.js, hero.js, as imagens, as fontes e OFL.txt juntos na raiz pública. A pasta .vscode e este guia são apenas para desenvolvimento. Configure o acesso na hospedagem conforme o público desejado.
