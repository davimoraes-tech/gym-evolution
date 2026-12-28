// Valores por 100 g. Itens t: TACO, 4ª edição (NEPA/UNICAMP, 2011). Itens u: USDA FoodData Central (SR Legacy e FNDDS). Itens i: IBGE, Tabela de composição nutricional dos alimentos consumidos no Brasil (POF 2008-2009). Medidas caseiras: POF/IBGE.
// id|grupo|nome|kcal|proteína|carboidrato|gordura|fibra|medidas|outros nomes
const FOOD_RAW = `
t1|cer|Arroz integral cozido|124|2.6|25.8|1|2.7|colher de sopa:25,escumadeira:85,concha:100|
t2|cer|Arroz, integral, cru|360|7.3|77.5|1.9|4.8||
t3|cer|Arroz branco cozido|128|2.5|28.1|0.2|1.6|colher de sopa:25,escumadeira:85,concha:100|arroz tipo 1
t4|cer|Arroz branco cru|358|7.2|78.8|0.3|1.6||
t5|cer|Arroz branco tipo 2 cozido|130|2.6|28.2|0.4|1.1|colher de sopa:25,escumadeira:85,concha:100|
t6|cer|Arroz branco tipo 2 cru|358|7.2|78.9|0.3|1.7||
t7|cer|Aveia em flocos|394|13.9|66.6|8.5|9.1|colher de sopa:15|
t8|sal|Biscoito doce maisena|443|8.1|75.2|12|2.1|unidade:5,pacote:200|bolacha maizena maria
t9|sal|Biscoito doce recheado com chocolate|472|6.4|70.5|19.6|3|unidade:13,pacote:200|bolacha trakinas passatempo negresco
t10|sal|Biscoito doce recheado com morango|471|5.7|71|19.6|1.5|unidade:13,pacote:200|bolacha trakinas passatempo
t11|sal|Biscoito doce wafer, recheado de chocolate|502|5.6|67.5|24.7|1.8|unidade:7.5,pacote:160|bis wafer bolacha
t12|sal|Biscoito doce wafer, recheado de morango|513|4.5|67.4|26.4|0.8|unidade:7.5,pacote:160|bolacha
t13|sal|Biscoito salgado cream cracker|432|10.1|68.7|14.4|2.5|unidade:5,pacote:200|bolacha agua e sal
t14|doc|Bolo mistura para|419|6.2|84.7|6.1|1.7||
t15|doc|Bolo pronto aipim|324|4.4|47.9|12.7|0.7|fatia:60|
t16|doc|Bolo pronto chocolate|410|6.2|54.7|18.5|1.4|fatia:60|
t17|doc|Bolo pronto coco|333|5.7|52.3|11.3|1.1|fatia:60|
t18|doc|Bolo pronto milho|311|4.8|45.1|12.4|0.7|fatia:60|
t19|cer|Canjica, branca, crua|358|7.2|78.1|1|5.5||
t20|cer|Canjica, com leite integral|112|2.4|23.6|1.2|1.2||
t21|cer|Cereais, milho, flocos, com sal|370|7.3|80.8|1.6|5.3||
t22|cer|Cereais, milho, flocos, sem sal|363|6.9|80.4|1.2|1.8||
t23|cer|Cereais, mingau, milho, infantil|394|6.4|87.3|1.1|3.2||
t24|cer|Cereais, mistura para vitamina, trigo, cevada e aveia|381|8.9|81.6|2.1|5||
t25|cer|Cereal matinal, milho|365|7.2|83.8|1|4.1||
t26|cer|Cereal matinal, milho, açúcar|377|4.7|88.8|0.7|2.1||
t27|cer|Creme de arroz, pó|386|7|83.9|1.2|1.1||
t28|cer|Creme de milho, pó|333|4.8|86.1|1.6|3.7||
t29|cer|Curau, milho verde|78|2.4|13.9|1.6|0.5||
t30|cer|Curau, milho verde, mistura para|402|2.2|79.8|13.4|2.5||
t31|cer|Farinha de arroz, enriquecida|363|1.3|85.5|0.3|0.6||
t32|cer|Farinha de centeio, integral|336|12.5|73.3|1.8|15.5||
t33|cer|Farinha de milho, amarela|351|7.2|79.1|1.5|5.5||
t34|cer|Farinha de rosca|371|11.4|75.8|1.5|4.8||
t35|cer|Farinha de trigo|360|9.8|75.1|1.4|2.3||
t36|cer|Farinha láctea, de cereais|415|11.9|77.8|5.8|1.9||
t37|cer|Massa de lasanha cozida|164|5.8|32.5|1.2|1.6||
t38|cer|Lasanha, massa fresca, crua|220|7|45.1|1.3|1.6||
t39|cer|Macarrão instantâneo (seco)|436|8.8|62.4|17.2|5.6||miojo lamen
t40|cer|Macarrão cru|371|10|77.9|1.3|2.9||
t41|cer|Macarrão com ovos, cru|371|10.3|76.6|2|2.3||
t42|cer|Milho, amido, cru|361|0.6|87.1|0|0.7||
t43|cer|Milho, fubá, cru|353|7.2|78.9|1.9|4.7||
t44|cer|Milho, verde, cru|138|6.6|28.6|0.6|3.9||
t45|cer|Milho, verde, enlatado, drenado|98|3.2|17.1|2.4|4.6||
t46|cer|Mingau tradicional, pó|373|0.6|89.3|0.4|0.9||
t47|cer|Pamonha, barra para cozimento, pré-cozida|171|2.6|30.7|4.8|2.4||
t48|cer|Pão aveia, forma|343|12.3|59.6|5.7|6|fatia:25|
t49|cer|Pão de soja|309|11.3|56.5|3.6|5.7||
t50|cer|Pão glúten, forma|253|12|44.1|2.7|2.5|fatia:25|
t51|cer|Pão milho, forma|292|8.3|56.4|3.1|4.3|fatia:25|
t52|cer|Pão de forma integral|253|9.4|49.9|3.7|6.9|fatia:25|
t53|cer|Pão francês|300|8|58.6|3.1|2.3|unidade:50,fatia:25|
t54|cer|Pão trigo, sovado|311|8.4|61.5|2.8|2.4||
t55|lan|Pastel, de carne, cru|289|10.7|42|8.8|1||
t56|lan|Pastel, de carne, frito|388|10.1|43.8|20.1|1|unidade pequena:32|
t57|lan|Pastel, de queijo, cru|308|9.9|45.9|9.6|1.1||
t58|lan|Pastel, de queijo, frito|422|8.7|48.1|22.7|0.9|unidade pequena:32|
t59|cer|Pastel, massa, crua|310|6.9|57.4|5.5|1.4||
t60|cer|Pastel, massa, frita|570|6|49.3|40.9|1.3||
t61|sal|Pipoca com óleo, sem sal|448|9.9|70.3|15.9|14.3|copo de requeijão:7|
t62|cer|Polenta, pré-cozida|103|2.3|23.3|0.3|2.4||
t63|cer|Torrada, pão francês|377|10.5|74.6|3.3|3.4||
t64|veg|Abóbora, cabotian, cozida|48|1.4|10.8|0.7|2.5||
t65|veg|Abóbora, cabotian, crua|39|1.7|8.4|0.5|2.2||
t66|veg|Abóbora, menina brasileira, crua|14|0.6|3.3|0|1.2||
t67|veg|Abóbora, moranga, crua|12|1|2.7|0.1|1.7||
t68|veg|Abóbora, moranga, refogada|29|0.4|6|0.8|1.5||
t69|veg|Abóbora, pescoço, crua|24|0.7|6.1|0.1|2.3||
t70|veg|Abobrinha, italiana, cozida|15|1.1|3|0.2|1.6||
t71|veg|Abobrinha, italiana, crua|19|1.1|4.3|0.1|1.4||
t72|veg|Abobrinha, italiana, refogada|24|1.1|4.2|0.8|1.4||
t73|veg|Abobrinha, paulista, crua|31|0.6|7.9|0.1|2.6||
t74|veg|Acelga, crua|21|1.4|4.6|0.1|1.1||
t75|veg|Agrião, cru|17|2.7|2.3|0.2|2.1||
t76|veg|Aipo, cru|19|0.8|4.3|0.1|1||
t77|veg|Alface, americana, crua|9|0.6|1.7|0.1|1|pegador:8|
t78|veg|Alface, crespa, crua|11|1.3|1.7|0.2|1.8|pegador:8|
t79|veg|Alface, lisa, crua|14|1.7|2.4|0.1|2.3|pegador:8|
t80|veg|Alface, roxa, crua|13|0.9|2.5|0.2|2|pegador:8|
t81|veg|Alfavaca, crua|29|2.7|5.2|0.5|4.1||
t82|veg|Alho, cru|113|7|23.9|0.2|4.3||
t83|veg|Alho-poró, cru|32|1.4|6.9|0.1|2.5||
t84|veg|Almeirão, cru|18|1.8|3.3|0.2|2.6||
t85|veg|Almeirão, refogado|65|1.7|5.7|4.8|3.4||
t86|veg|Mandioquinha cozida|80|0.9|18.9|0.2|1.8||batata baroa
t87|veg|Mandioquinha crua|101|1|24|0.2|2.1||batata baroa
t88|veg|Batata-doce cozida|77|0.6|18.4|0.1|2.2|pedaço:70|
t89|veg|Batata-doce crua|118|1.3|28.2|0.1|2.6|pedaço:70|
t90|sal|Batata chips|543|5.6|51.2|36.6|2.5||ruffles lays pringles salgadinho
t91|veg|Batata cozida|52|1.2|11.9|0|1.3|colher de sopa:30,unidade:140|
t92|veg|Batata crua|64|1.8|14.7|0|1.2||
t93|veg|Batata frita|267|5|35.6|13.1|8.1|escumadeira:65,pegador:25|
t94|veg|Batata sauté|68|1.3|14.1|0.9|1.4|colher de sopa:30,unidade:140|
t95|veg|Berinjela, cozida|19|0.7|4.5|0.1|2.5||
t96|veg|Berinjela, crua|20|1.2|4.4|0.1|2.9||
t97|veg|Beterraba, cozida|32|1.3|7.2|0.1|1.9||
t98|veg|Beterraba, crua|49|1.9|11.1|0.1|3.4||
t99|sal|Biscoito polvilho doce|438|1.3|80.5|12.2|1.2|pacote:30|
t100|veg|Brócolis, cozido|25|2.1|4.4|0.5|3.4|colher de sopa:10|
t101|veg|Brócolis, cru|25|3.6|4|0.3|2.9||
t102|veg|Cará, cozido|78|1.5|18.9|0.1|2.6||
t103|veg|Cará, cru|96|2.3|23|0.1|7.3||
t104|veg|Caruru, cru|34|3.2|6|0.6|4.5||
t105|veg|Catalonha, crua|24|1.9|4.8|0.3|2||
t106|veg|Catalonha, refogada|63|1.9|4.8|4.8|3.6||
t107|veg|Cebola, crua|39|1.7|8.9|0.1|2.2||
t108|veg|Cebolinha, crua|20|1.9|3.4|0.3|3.5||
t109|veg|Cenoura, cozida|30|0.8|6.7|0.2|2.6|colher de sopa:25,unidade:100|
t110|veg|Cenoura, crua|34|1.3|7.7|0.2|3.2|colher de sopa:25,unidade:100|
t111|veg|Chicória, crua|14|1.1|2.9|0.1|2.2||
t112|veg|Chuchu, cozido|19|0.4|4.8|0|1||
t113|veg|Chuchu, cru|17|0.7|4.1|0.1|1.3||
t114|veg|Coentro, folhas desidratadas|309|20.9|48|10.4|37.3||
t115|veg|Couve, manteiga, crua|27|2.9|4.3|0.5|3.1||
t116|veg|Couve, manteiga, refogada|90|1.7|8.7|6.6|5.7||
t117|veg|Couve-flor, crua|23|1.9|4.5|0.2|2.4||
t118|veg|Couve-flor, cozida|19|1.2|3.9|0.3|2.1||
t119|veg|Espinafre, Nova Zelândia, cru|16|2|2.6|0.2|2.1||
t120|veg|Espinafre, Nova Zelândia, refogado|67|2.7|4.2|5.4|2.5||
t121|veg|Farinha de mandioca, crua|361|1.6|87.9|0.3|6.4||
t122|veg|Farinha de mandioca, torrada|365|1.2|89.2|0.3|6.5||
t123|veg|Farinha de puba|360|1.6|87.3|0.5|4.2||
t124|veg|Fécula, de mandioca|331|0.5|81.1|0.3|0.6||
t125|veg|Feijão, broto, cru|39|4.2|7.8|0.1|2||
t126|veg|Inhame, cru|97|2.1|23.2|0.2|1.7||
t127|veg|Jiló, cru|27|1.4|6.2|0.2|4.8||
t128|veg|Jurubeba, crua|126|4.4|23.1|3.9|23.9||
t129|veg|Mandioca cozida|125|0.6|30.1|0.3|1.6|pedaço:100|aipim macaxeira
t130|veg|Mandioca crua|151|1.1|36.2|0.3|1.9||aipim macaxeira
t131|veg|Farofa temperada|406|2.1|80.3|9.1|7.8|colher de sopa:15|farofa mandioca
t132|veg|Mandioca frita|300|1.4|50.3|11.2|1.9||aipim macaxeira
t133|veg|Manjericão, cru|21|2|3.6|0.4|3.3||
t134|veg|Maxixe, cru|14|1.4|2.7|0.1|2.2||
t135|veg|Mostarda, folha, crua|18|2.1|3.2|0.2|1.9||
t136|veg|Nhoque, batata, cozido|181|5.9|36.8|1.9|1.8||
t137|veg|Nabo, cru|18|1.2|4.1|0.1|2.6||
t138|veg|Palmito, Juçara, em conserva|23|1.8|4.3|0.4|3.1||
t139|veg|Palmito, pupunha, em conserva|29|2.5|5.5|0.5|2.5||
t140|veg|Pão de queijo assado|363|5.1|34.2|24.6|0.6|unidade:20|
t141|veg|Pão de queijo cru|295|3.6|38.5|14|1|unidade:20|
t142|veg|Pepino, cru|10|0.9|2|0|1.1||
t143|veg|Pimentão, amarelo, cru|28|1.2|6|0.4|1.9||
t144|veg|Pimentão, verde, cru|21|1.1|4.9|0.1|2.6||
t145|veg|Pimentão, vermelho, cru|23|1|5.5|0.1|1.6||
t146|veg|Polvilho, doce|351|0.4|86.8|0|0.2||
t147|veg|Quiabo, cru|30|1.9|6.4|0.3|4.6||
t148|veg|Rabanete, cru|14|1.4|2.7|0.1|2.2||
t149|veg|Repolho, branco, cru|17|0.9|3.9|0.1|1.9||
t150|veg|Repolho, roxo, cru|31|1.9|7.2|0.1|2||
t151|veg|Repolho, roxo, refogado|42|1.8|7.6|1.2|1.8||
t152|veg|Rúcula, crua|13|1.8|2.2|0.1|1.7||
t153|veg|Salsa, crua|33|3.3|5.7|0.6|1.9||
t154|veg|Seleta de legumes, enlatada|57|3.4|12.7|0.4|3.1||
t155|veg|Serralha, crua|30|2.7|4.9|0.7|3.5||
t156|veg|Taioba, crua|34|2.9|5.4|0.9|4.5||
t157|veg|Tomate cru|15|1.1|3.1|0.2|1.2|fatia:15,colher de sopa:30|
t158|veg|Tomate, extrato|61|2.4|15|0.2|2.8||
t159|veg|Tomate, molho industrializado|38|1.4|7.7|0.9|3.1||
t160|veg|Tomate, purê|28|1.4|6.9|0|1||
t161|veg|Tomate, salada|21|0.8|5.1|0|2.3||
t162|veg|Vagem, crua|25|1.8|5.3|0.2|2.4||
t163|fru|Abacate|96|1.2|6|8.4|6.3|colher de sopa:45,unidade:430|
t164|fru|Abacaxi|48|0.9|12.3|0.1|1|fatia:75|
t165|fru|Abacaxi, polpa, congelada|31|0.5|7.8|0.1|0.3||
t166|fru|Abiu, cru|62|0.8|14.9|0.7|1.7||
t167|fru|Açaí com xarope de guaraná|110|0.7|21.5|3.7|1.7||
t168|fru|Açaí, polpa pura|58|0.8|6.2|3.9|2.6||
t169|fru|Acerola, crua|33|0.9|8|0.2|1.5||acerola
t170|fru|Acerola, polpa, congelada|22|0.6|5.5|0|0.7||
t171|fru|Ameixa, calda, enlatada|183|0.4|46.9|0|0.5||
t172|fru|Ameixa, crua|53|0.8|13.9|0|2.4||
t173|fru|Ameixa, em calda, enlatada, drenada|177|1|47.7|0.3|4.5||
t174|fru|Atemóia, crua|97|1|25.3|0.3|2.1||
t175|fru|Banana da terra crua|128|1.4|33.7|0.2|1.5||
t176|fru|Banana, doce em barra|280|2.2|75.7|0.1|3.8||
t177|fru|Banana, figo, crua|105|1.1|27.8|0.1|2.8||
t178|fru|Banana maçã|87|1.8|22.3|0.1|2.6|unidade:75|
t179|fru|Banana nanica|92|1.4|23.8|0.1|1.9|unidade:75|
t180|fru|Banana, ouro, crua|112|1.5|29.3|0.2|2||
t181|fru|Banana, pacova, crua|78|1.2|20.3|0.1|2||
t182|fru|Banana prata|98|1.3|26|0.1|2|unidade:75|
t183|fru|Cacau, cru|74|1|19.4|0.1|2.2||
t184|fru|Cajá-Manga, cru|46|1.3|11.4|0|2.6||
t185|fru|Cajá, polpa, congelada|26|0.6|6.4|0.2|1.4||
t186|fru|Caju, cru|43|1|10.3|0.3|1.7||
t187|fru|Caju, polpa, congelada|37|0.5|9.4|0.2|0.8||
t188|fru|Caju, suco concentrado, envasado|45|0.4|10.7|0.2|0.6||
t189|fru|Caqui, chocolate, cru|71|0.4|19.3|0.1|6.5||
t190|fru|Carambola, crua|46|0.9|11.5|0.2|2||
t191|fru|Ciriguela, crua|76|1.4|18.9|0.4|3.9||
t192|fru|Cupuaçu, cru|49|1.2|10.4|1|3.1||
t193|fru|Cupuaçu, polpa, congelada|49|0.8|11.4|0.6|1.6||
t194|fru|Figo, cru|41|1|10.2|0.2|1.8||
t195|fru|Figo, enlatado, em calda|184|0.6|50.3|0.1|2||
t196|fru|Fruta-pão, crua|67|1.1|17.2|0.2|5.5||
t197|fru|Goiaba, branca, com casca, crua|52|0.9|12.4|0.5|6.3||
t198|fru|Goiaba, doce em pasta|269|0.6|74.1|0|3.7||
t199|fru|Goiaba, doce, cascão|286|0.4|78.7|0.1|4.4||
t200|fru|Goiaba, vermelha, com casca, crua|54|1.1|13|0.4|6.2||
t201|fru|Graviola, crua|62|0.8|15.8|0.2|1.9||
t202|fru|Graviola, polpa, congelada|38|0.6|9.8|0.1|1.2||
t203|fru|Jabuticaba, crua|58|0.6|15.3|0.1|2.3||
t204|fru|Jaca, crua|88|1.4|22.5|0.3|2.4||
t205|fru|Jambo, cru|27|0.9|6.5|0.1|5.1||
t206|fru|Jamelão, cru|41|0.5|10.6|0.1|1.8||
t207|fru|Kiwi|51|1.3|11.5|0.6|2.7|unidade:94|
t208|fru|Laranja, baía, crua|45|1|11.5|0.1|1.1|unidade:180|
t209|fru|Laranja, baía, suco|37|0.7|8.7|0|0|copo americano:150,copo de requeijão:240|
t210|fru|Laranja, da terra, crua|51|1.1|12.9|0.2|4|unidade:180|
t211|fru|Laranja, da terra, suco|41|0.7|9.6|0.1|1|copo americano:150,copo de requeijão:240|
t212|fru|Laranja, lima, crua|46|1.1|11.5|0.1|1.8|unidade:180|
t213|fru|Laranja, lima, suco|39|0.7|9.2|0.1|0.4|copo americano:150,copo de requeijão:240|
t214|fru|Laranja pera|37|1|8.9|0.1|0.8|unidade:180|
t215|fru|Suco de laranja pera|33|0.7|7.6|0.1|0|copo americano:150,copo de requeijão:240|
t216|fru|Laranja, valência, crua|46|0.8|11.7|0.2|1.7|unidade:180|
t217|fru|Laranja, valência, suco|36|0.5|8.6|0.1|0.4|copo americano:150,copo de requeijão:240|
t218|fru|Limão, cravo, suco|14|0.3|5.2|0|0||
t219|fru|Limão, galego, suco|22|0.6|7.3|0.1|0||
t220|fru|Limão, tahiti, cru|32|0.9|11.1|0.1|1.2||
t221|fru|Maçã, Argentina, com casca, crua|63|0.2|16.6|0.2|2|unidade:150,fatia:37.5|
t222|fru|Maçã Fuji com casca|56|0.3|15.2|0|1.3|unidade:150,fatia:37.5|
t223|fru|Macaúba, crua|404|2.1|13.9|40.7|13.4||
t224|fru|Mamão, doce em calda, drenado|196|0.2|54|0.1|1.3||
t225|fru|Mamão formosa|45|0.8|11.6|0.1|1.8|fatia:170|
t226|fru|Mamão papaia|40|0.5|10.4|0.1|1|fatia:170|
t227|fru|Mamão verde, doce em calda, drenado|209|0.3|57.6|0.1|1.2||
t228|fru|Manga, Haden, crua|64|0.4|16.7|0.3|1.6|unidade:140|
t229|fru|Manga, Palmer, crua|72|0.4|19.4|0.2|1.6|unidade:140|
t230|fru|Manga, polpa, congelada|48|0.4|12.5|0.2|1.1||
t231|fru|Manga, Tommy Atkins, crua|51|0.9|12.8|0.2|2.1|unidade:140|
t232|fru|Maracujá, cru|68|2|12.3|2.1|1.1||
t233|fru|Maracujá, polpa, congelada|39|0.8|9.6|0.2|0.5||
t234|fru|Maracujá, suco concentrado, envasado|42|0.8|9.6|0.2|0.4||
t235|fru|Melancia|33|0.9|8.1|0|0.1|fatia:200|
t236|fru|Melão|29|0.7|7.5|0|0.3|fatia:90|
t237|fru|Mexerica, Murcote, crua|58|0.9|14.9|0.1|3.1||
t238|fru|Mexerica, Rio, crua|37|0.7|9.3|0.1|2.7||
t239|fru|Morango|30|0.9|6.8|0.3|1.7|unidade:12|
t240|fru|Nêspera, crua|43|0.3|11.5|0|3||
t241|fru|Pequi, cru|205|2.3|13|18|19||
t242|fru|Pêra, Park, crua|61|0.2|16.1|0.2|3||
t243|fru|Pêra, Williams, crua|53|0.6|14|0.1|3||
t244|fru|Pêssego, Aurora, cru|36|0.8|9.3|0|1.4||
t245|fru|Pêssego, enlatado, em calda|63|0.7|16.9|0|1||
t246|fru|Pinha, crua|88|1.5|22.4|0.3|3.4||
t247|fru|Pitanga, crua|41|0.9|10.2|0.2|3.2||
t248|fru|Pitanga, polpa, congelada|19|0.3|4.8|0.1|0.7||
t249|fru|Romã, crua|56|0.4|15.1|0|0.4||
t250|fru|Tamarindo, cru|276|3.2|72.5|0.5|6.4||
t251|fru|Tangerina, Poncã, crua|38|0.8|9.6|0.1|0.9||mexerica bergamota
t252|fru|Tangerina, Poncã, suco|36|0.5|8.8|0|0||
t253|fru|Tucumã, cru|262|2.1|26.5|19.1|12.7||
t254|fru|Umbu, cru|37|0.8|9.4|0|2||
t255|fru|Umbu, polpa, congelada|34|0.5|8.8|0.1|1.3||
t256|fru|Uva, Itália, crua|53|0.7|13.6|0.2|0.9|unidade:8|
t257|fru|Uva, Rubi, crua|49|0.6|12.7|0.2|0.9|unidade:8|
t258|fru|Uva, suco concentrado, envasado|58|0|14.7|0|0.2||
t259|gor|Azeite de dendê|884|0|0|100|0||
t260|gor|Azeite de oliva extra virgem|884|0|0|100|0|colher de chá:2,colher de sopa:8|
t261|gor|Manteiga com sal|726|0.4|0.1|82.4|0|colher de chá:8|
t262|gor|Manteiga sem sal|758|0.4|0|86|0|colher de chá:8|
t263|gor|Margarina, com óleo hidrogenado, com sal (65% de lipídeos)|596|0|0|67.4|0|colher de chá:8|
t264|gor|Margarina, com óleo hidrogenado, sem sal (80% de lipídeos)|723|0|0|81.7|0|colher de chá:8|
t265|gor|Margarina, com óleo interesterificado, com sal (65% de lipídeos)|594|0|0|67.2|0|colher de chá:8|
t266|gor|Margarina, com óleo interesterificado, sem sal (65% de lipídeos)|593|0|0|67.1|0|colher de chá:8|
t267|gor|Óleo de babaçu|884|0|0|100|0|colher de chá:2,colher de sopa:8|
t268|gor|Óleo de canola|884|0|0|100|0|colher de chá:2,colher de sopa:8|
t269|gor|Óleo de girassol|884|0|0|100|0|colher de chá:2,colher de sopa:8|
t270|gor|Óleo de milho|884|0|0|100|0|colher de chá:2,colher de sopa:8|
t271|gor|Óleo de pequi|884|0|0|100|0|colher de chá:2,colher de sopa:8|
t272|gor|Óleo de soja|884|0|0|100|0|colher de chá:2,colher de sopa:8|
t273|pei|Abadejo, filé, congelado, assado|112|23.5|0|1.2|0||
t274|pei|Abadejo, filé, congelado, cozido|91|19.3|0|0.9|0||
t275|pei|Abadejo, filé, congelado, cru|59|13.1|0|0.4|0||
t276|pei|Abadejo, filé, congelado, grelhado|130|27.6|0|1.3|0||
t277|pei|Atum em conserva de óleo|166|26.2|0|6|0||
t278|pei|Atum, fresco, cru|118|25.7|0|0.9|0||
t279|pei|Bacalhau, salgado, cru|136|29|0|1.3|0||
t280|pei|Bacalhau, salgado, refogado|140|24|1.2|3.6|0||
t281|pei|Cação, posta, com farinha de trigo, frita|208|25|3.1|10|0.5||
t282|pei|Cação, posta, cozida|116|25.6|0|0.7|0||
t283|pei|Cação, posta, crua|83|17.9|0|0.8|0||
t284|pei|Camarão, Rio Grande, grande, cozido|90|19|0|1|0||
t285|pei|Camarão, Rio Grande, grande, cru|47|10|0|0.5|0||
t286|pei|Camarão, Sete Barbas, sem cabeça, com casca, frito|231|18.4|2.9|15.6|0||
t287|pei|Caranguejo, cozido|83|18.5|0|0.4|0||
t288|pei|Corimba, cru|128|17.4|0|6|0||
t289|pei|Corimbatá, assado|261|19.9|0|19.6|0||
t290|pei|Corimbatá, cozido|239|20.1|0|16.9|0||
t291|pei|Corvina de água doce, crua|101|18.9|0|2.2|0||
t292|pei|Corvina do mar, crua|94|18.6|0|1.6|0||
t293|pei|Corvina grande, assada|147|26.8|0|3.6|0||
t294|pei|Corvina grande, cozida|100|23.4|0|2.6|0||
t295|pei|Dourada de água doce, fresca|131|18.8|0|5.6|0||
t296|pei|Lambari, congelado, cru|131|16.8|0|6.5|0||
t297|pei|Lambari, congelado, frito|327|28.4|0|22.8|0||
t298|pei|Lambari, fresco, cru|152|15.7|0|9.4|0||
t299|pei|Manjuba, com farinha de trigo, frita|344|23.4|10.2|22.6|0.4||
t300|pei|Manjuba, frita|349|30.1|0|24.5|0||
t301|pei|Merluza, filé, assado|122|26.6|0|0.9|0||
t302|pei|Merluza, filé, cru|89|16.6|0|2|0||
t303|pei|Merluza, filé, frito|192|26.9|0|8.5|0||
t304|pei|Pescada, branca, crua|111|16.3|0|4.6|0||
t305|pei|Pescada, branca, frita|223|27.4|0|11.8|0||
t306|pei|Pescada, filé, com farinha de trigo, frito|283|21.4|5|19.1|0||
t307|pei|Pescada, filé, cru|107|16.6|0|4|0||
t308|pei|Pescada, filé, frito|154|28.6|0|3.6|0||
t309|pei|Pescada, filé, molho escabeche|142|11.8|5|8|0.8||
t310|pei|Pescadinha, crua|76|15.5|0|1.1|0||
t311|pei|Pintado, assado|192|36.5|0|4|0||
t312|pei|Pintado, cru|91|18.6|0|1.3|0||
t313|pei|Pintado, grelhado|152|30.8|0|2.3|0||
t314|pei|Porquinho, cru|93|20.5|0|0.6|0||
t315|pei|Salmão com pele grelhado|229|23.9|0|14|0||
t316|pei|Salmão, sem pele, fresco, cru|170|19.3|0|9.7|0||
t317|pei|Salmão sem pele grelhado|243|26.1|0|14.5|0||
t318|pei|Sardinha, assada|164|32.2|0|3|0||
t319|pei|Sardinha em conserva de óleo|285|15.9|0|24|0||
t320|pei|Sardinha, frita|257|33.4|0|12.7|0||
t321|pei|Sardinha, inteira, crua|114|21.1|0|2.6|0||
t322|pei|Tucunaré, filé, congelado, cru|88|18|0|1.2|0||
t323|car|Apresuntado|129|13.4|2.9|6.7|0||
t324|car|Caldo de carne, tablete|241|7.8|15.1|16.6|0.6||
t325|car|Caldo de galinha, tablete|251|6.3|10.6|20.4|11.8||
t326|car|Carne moída (acém) cozida|212|26.7|0|10.9|0|colher de sopa:25,concha:120|boi bovina
t327|car|Carne moída (acém) crua|137|19.4|0|5.9|0|colher de sopa:25,concha:120|boi bovina
t328|car|Acém, sem gordura, cozido|215|27.3|0|10.9|0||carne boi
t329|car|Acém, sem gordura, cru|144|20.8|0|6.1|0||carne boi
t330|car|Almôndegas, cruas|189|12.3|9.8|11.2|0||carne boi
t331|car|Almôndegas, fritas|272|18.2|14.3|15.8|0||carne boi
t332|car|Bucho, cozido|133|21.6|0|4.5|0||carne boi
t333|car|Bucho, cru|137|20.5|0|5.5|0||carne boi
t334|car|Capa de contra-filé, com gordura, crua|217|19.2|0|15|0||carne boi
t335|car|Capa de contra-filé, com gordura, grelhada|312|30.7|0|20|0||carne boi
t336|car|Capa de contra-filé, sem gordura, crua|131|21.5|0|4.3|0||carne boi
t337|car|Capa de contra-filé, sem gordura, grelhada|239|35.1|0|9.9|0||carne boi
t338|car|Charque, cozido|263|36.4|0|11.9|0||carne boi
t339|car|Charque, cru|249|22.7|0|16.8|0||carne boi
t340|car|Contra-filé, à milanesa|352|20.6|12.2|24|0.4||carne boi
t341|car|Contra-filé de costela, cru|202|19.8|0|13.1|0||carne boi
t342|car|Contra-filé de costela, grelhado|275|29.9|0|16.3|0||carne boi
t343|car|Contra-filé, com gordura, cru|206|21.1|0|12.8|0||carne boi
t344|car|Contrafilé com gordura grelhado|278|32.4|0|15.5|0|bife:100,pedaço:35|carne boi
t345|car|Contra-filé, sem gordura, cru|157|24|0|6|0||carne boi
t346|car|Contrafilé sem gordura grelhado|194|35.9|0|4.5|0|bife:100,pedaço:35|carne boi
t347|car|Costela, assada|373|28.8|0|27.7|0||carne boi
t348|car|Costela, crua|358|16.7|0|31.8|0||carne boi
t349|car|Coxão duro, sem gordura, cozido|217|31.9|0|8.9|0||carne boi
t350|car|Coxão duro, sem gordura, cru|148|21.5|0|6.2|0||carne boi
t351|car|Coxão mole, sem gordura, cozido|219|32.4|0|8.9|0||carne boi
t352|car|Coxão mole, sem gordura, cru|169|21.2|0|8.7|0||carne boi
t353|car|Cupim, assado|330|28.6|0|23|0||carne boi
t354|car|Cupim, cru|221|19.5|0|15.3|0||carne boi
t355|car|Fígado, cru|141|20.7|1.1|5.4|0||carne boi
t356|car|Fígado, grelhado|225|29.9|4.2|9|0||carne boi
t357|car|Filé mignon, sem gordura, cru|143|21.6|0|5.6|0||carne boi
t358|car|Filé mignon grelhado|220|32.8|0|8.8|0|bife:100,pedaço:35|carne boi
t359|car|Flanco, sem gordura, cozido|196|29.4|0|7.8|0||carne boi
t360|car|Flanco, sem gordura, cru|141|20|0|6.2|0||carne boi
t361|car|Fraldinha, com gordura, cozida|338|24.2|0|26|0||carne boi
t362|car|Fraldinha, com gordura, crua|221|17.6|0|16.1|0||carne boi
t363|car|Lagarto, cozido|222|32.9|0|9.1|0||carne boi
t364|car|Lagarto, cru|135|20.5|0|5.2|0||carne boi
t365|car|Língua, cozida|315|21.4|0|24.8|0||carne boi
t366|car|Língua, crua|215|17.1|0|15.8|0||carne boi
t367|car|Maminha, crua|153|20.9|0|7|0||carne boi
t368|car|Maminha, grelhada|153|30.7|0|2.4|0|bife:100,pedaço:35|carne boi
t369|car|Miolo de alcatra, sem gordura, cru|163|21.6|0|7.8|0||carne boi
t370|car|Alcatra grelhada|241|31.9|0|11.6|0|bife:100,pedaço:35|carne boi
t371|car|Músculo, sem gordura, cozido|194|31.2|0|6.7|0||carne boi
t372|car|Músculo, sem gordura, cru|142|21.6|0|5.5|0||carne boi
t373|car|Paleta, com gordura, crua|159|21.4|0|7.5|0||carne boi
t374|car|Paleta, sem gordura, cozida|194|29.7|0|7.4|0||carne boi
t375|car|Paleta, sem gordura, crua|141|21|0|5.7|0||carne boi
t376|car|Patinho, sem gordura, cru|133|21.7|0|4.5|0||carne boi
t377|car|Patinho grelhado|219|35.9|0|7.3|0|bife:100,pedaço:35|carne boi
t378|car|Peito, sem gordura, cozido|338|22.2|0|27|0||carne boi
t379|car|Peito, sem gordura, cru|259|17.6|0|20.4|0||carne boi
t380|car|Picanha, com gordura, crua|213|18.8|0|14.7|0||carne boi
t381|car|Picanha com gordura grelhada|289|26.4|0|19.5|0|bife:100,pedaço:35|carne boi
t382|car|Picanha, sem gordura, crua|134|21.3|0|4.7|0||carne boi
t383|car|Picanha sem gordura grelhada|238|31.9|0|11.3|0|bife:100,pedaço:35|carne boi
t384|car|Seca, cozida|313|26.9|0|21.9|0||carne boi
t385|car|Seca, crua|313|19.7|0|25.4|0||carne boi
t386|lan|Coxinha de frango, frita|283|9.6|34.5|11.8|5|unidade:50,unidade pequena:20|salgado
t387|car|Croquete, de carne, cru|246|12|13.9|15.6|0||
t388|car|Croquete, de carne, frito|347|16.9|18.1|22.7|0||
t389|car|Empada de frango, pré-cozida, assada|358|6.9|47.5|15.6|2.2||
t390|car|Empada, de frango, pré-cozida|377|7.3|35.5|22.9|2.2||
t391|car|Frango, asa, com pele, crua|213|18.1|0|15.1|0||
t392|car|Frango, caipira, inteiro, com pele, cozido|243|23.9|0|15.6|0||
t393|car|Frango, caipira, inteiro, sem pele, cozido|196|29.6|0|7.7|0||
t394|car|Frango, coração, cru|222|12.6|0|18.6|0||
t395|car|Frango, coração, grelhado|207|22.4|0.6|12.1|0||
t396|car|Frango, coxa, com pele, assada|215|28.5|0.1|10.4|0||
t397|car|Frango, coxa, com pele, crua|161|17.1|0|9.8|0||
t398|car|Frango, coxa, sem pele, cozida|167|26.9|0|5.8|0||
t399|car|Frango, coxa, sem pele, crua|120|17.8|0|4.9|0||
t400|car|Frango, fígado, cru|106|17.6|0|3.5|0||
t401|car|Frango, filé, à milanesa|221|28.5|7.5|7.8|1.1||
t402|car|Frango, inteiro, com pele, cru|226|16.4|0|17.3|0||
t403|car|Frango, inteiro, sem pele, assado|187|28|0|7.5|0||
t404|car|Frango, inteiro, sem pele, cozido|170|25|0|7.1|0||
t405|car|Frango, inteiro, sem pele, cru|129|20.6|0|4.6|0||
t406|car|Frango, peito, com pele, assado|212|33.4|0|7.6|0|filé:100|
t407|car|Frango, peito, com pele, cru|149|20.8|0|6.7|0|filé:100|
t408|car|Peito de frango cozido|163|31.5|0|3.2|0|filé:100|
t409|car|Peito de frango cru|119|21.5|0|3|0||
t410|car|Peito de frango grelhado|159|32|0|2.5|0|filé:100|
t411|car|Frango, sobrecoxa, com pele, assada|260|28.7|0|15.2|0||
t412|car|Frango, sobrecoxa, com pele, crua|255|15.5|0|20.9|0||
t413|car|Sobrecoxa de frango sem pele, assada|233|29.2|0|12|0||
t414|car|Frango, sobrecoxa, sem pele, crua|162|17.6|0|9.6|0||
t415|car|Hambúrguer, bovino, cru|215|13.2|4.2|16.2|0||
t416|car|Hambúrguer, bovino, frito|258|20|6.3|17|0||
t417|car|Hambúrguer, bovino, grelhado|210|13.2|11.3|12.4|0||
t418|car|Linguiça, frango, crua|218|14.2|0|17.4|0||
t419|car|Linguiça, frango, frita|245|18.3|0|18.5|0||
t420|car|Linguiça, frango, grelhada|244|18.2|0|18.4|0||
t421|car|Linguiça, porco, crua|227|16.1|0|17.6|0||
t422|car|Linguiça, porco, frita|280|20.5|0|21.3|0||
t423|car|Linguiça, porco, grelhada|296|23.2|0|21.9|0||
t424|car|Mortadela|269|12|5.8|21.6|0|fatia:15|
t425|car|Peru, congelado, assado|163|26.2|0|5.7|0||
t426|car|Peru, congelado, cru|94|18.1|0|1.8|0||
t427|car|Porco, bisteca, crua|164|21.5|0|8|0||
t428|car|Porco, bisteca, frita|311|33.7|0|18.5|0||
t429|car|Porco, bisteca, grelhada|280|28.9|0|17.4|0||
t430|car|Porco, costela, assada|402|30.2|0|30.3|0||
t431|car|Porco, costela, crua|256|18|0|19.8|0||
t432|car|Porco, lombo, assado|210|35.7|0|6.4|0||
t433|car|Porco, lombo, cru|176|22.6|0|8.8|0||
t434|car|Porco, orelha, salgada, crua|258|18.5|0|19.9|0||
t435|car|Porco, pernil, assado|262|32.1|0|13.9|0||
t436|car|Porco, pernil, cru|186|20.1|0|11.1|0||
t437|car|Porco, rabo, salgado, cru|377|15.6|0|34.5|0||
t438|car|Presunto com capa de gordura|128|14.4|1.4|6.8|0|fatia:15|
t439|car|Presunto sem gordura|94|14.3|2.1|2.7|0|fatia:15|
t440|car|Quibe, assado|136|14.6|12.9|2.7|1.9||
t441|car|Quibe, cru|109|12.4|10.8|1.7|1.6||
t442|car|Quibe, frito|254|14.9|12.3|15.8|0||
t443|car|Salame|398|25.8|2.9|30.6|0||
t444|car|Toucinho, cru|593|11.5|0|60.3|0||
t445|car|Toucinho, frito|697|27.3|0|64.3|0||
t446|lei|Bebida láctea, pêssego|55|2.1|7.6|1.9|0.3||
t447|lei|Creme de leite|221|1.5|4.5|22.5|0||
t448|lei|Iogurte natural|51|4.1|1.9|3|0|colher de sopa:15,copo americano:150|
t449|lei|Iogurte natural desnatado|41|3.8|5.8|0.3|0|colher de sopa:15,copo americano:150|
t451|lei|Iogurte, sabor morango|70|2.7|9.7|2.3|0.2|colher de sopa:15,copo americano:150|
t452|lei|Iogurte, sabor pêssego|68|2.5|9.4|2.3|0.7|colher de sopa:15,copo americano:150|
t453|lei|Leite condensado|313|7.7|57|6.7|0|colher de sopa:15|
t454|lei|Leite de cabra|66|3.1|5.2|3.8|0||
t455|lei|Leite achocolatado|83|2.1|14.2|2.2|0.6|copo americano:150,copo de requeijão:240|
t456|lei|Leite em pó desnatado|362|34.7|53|0.9|0|colher de sopa:16|
t459|lei|Leite em pó integral|497|25.4|39.2|26.9|0|colher de sopa:16|
t460|lei|Leite fermentado|70|1.9|15.7|0.1|0||
t461|lei|Queijo minas frescal|264|17.4|3.2|20.2|0|fatia:45|
t462|lei|Queijo minas, meia cura|321|21.2|3.6|24.6|0||
t463|lei|Queijo muçarela|330|22.6|3|25.2|0|fatia:20|mussarela mozarela queijo
t464|lei|Queijo parmesão|453|35.6|1.7|33.5|0|colher de sopa:15|
t465|lei|Queijo pasteurizado cremoso|303|9.4|5.7|27.4|0||
t466|lei|Queijo petit suisse, morango|121|5.8|18.5|2.8|0||
t467|lei|Queijo prato|360|22.7|1.9|29.1|0|fatia:15|
t469|lei|Ricota|140|12.6|3.8|8.1|0|colher de sopa:44,fatia:35|queijo
t470|beb|Bebida isotônica, sabores variados|26|0|6.4|0|0|garrafa:500|isotonico gatorade powerade
t471|beb|Café sem açúcar|9|0.7|1.5|0.1|0|copo americano:150,copo de requeijão:240|
t472|beb|Cachaça|216|0|0|0|0||aguardente pinga
t473|beb|Cana, caldo de|65|0|18.2|0|0.1|copo americano:150,copo de requeijão:240|garapa
t474|beb|Cerveja pilsen|41|0.6|3.3|0|0|copo americano:150,copo de requeijão:240,lata:350,garrafa:600|breja chope chopp
t475|beb|Chá, erva-doce, infusão 5%|1|0|0.4|0|0|copo americano:150,copo de requeijão:240|
t476|beb|Chá, mate, infusão 5%|3|0|0.6|0.1|0|copo americano:150,copo de requeijão:240|
t477|beb|Chá, preto, infusão 5%|2|0|0.6|0|0|copo americano:150,copo de requeijão:240|
t478|beb|Água de coco|22|0|5.3|0|0.1|copo americano:150,copo de requeijão:240|
t479|beb|Refrigerante, tipo água tônica|31|0|8|0|0|copo americano:150,copo de requeijão:240,lata:350|
t480|beb|Refrigerante de cola|34|0|8.7|0|0|copo americano:150,copo de requeijão:240,lata:350,garrafa:600|coca-cola coca pepsi
t481|beb|Refrigerante de guaraná|39|0|10|0|0|copo americano:150,copo de requeijão:240,lata:350,garrafa:600|antarctica
t482|beb|Refrigerante, tipo laranja|46|0|11.8|0|0|copo americano:150,copo de requeijão:240,lata:350,garrafa:600|fanta sukita
t483|beb|Refrigerante, tipo limão|40|0|10.3|0|0|copo americano:150,copo de requeijão:240,lata:350,garrafa:600|sprite soda
t484|ovo|Omelete, de queijo|268|15.6|0.4|22|0||
t485|ovo|Ovo, de codorna, inteiro, cru|177|13.7|0.8|12.7|0||
t486|ovo|Clara de ovo cozida|59|13.4|0|0.1|0||
t487|ovo|Gema de ovo cozida|353|15.9|1.6|30.8|0||
t488|ovo|Ovo cozido|146|13.3|0.6|9.5|0|unidade:45|
t489|ovo|Ovo cru|143|13|1.6|8.9|0|unidade:45|
t490|ovo|Ovo frito|240|15.6|1.2|18.6|0|unidade:50|
t491|doc|Achocolatado, pó|401|4.2|91.2|2.2|3.9|colher de sopa:16|
t492|doc|Açúcar, cristal|387|0.3|99.6|0|0|colher de chá:5,colher de sopa:24|
t493|doc|Açúcar, mascavo|369|0.8|94.5|0.1|0|colher de chá:5,colher de sopa:24|
t494|doc|Açúcar refinado|387|0.3|99.5|0|0|colher de chá:5,colher de sopa:24|
t495|doc|Chocolate ao leite|540|7.2|59.6|30.3|2.2|quadradinho:6.3,porção:25,barra:170|tablete lacta garoto nestle
t496|doc|Chocolate, ao leite, com castanha do Pará|559|7.4|55.4|34.2|2.5||
t497|doc|Chocolate, ao leite, dietético|557|6.9|56.3|33.8|2.8||
t498|doc|Chocolate meio amargo|475|4.9|62.4|29.9|4.9|quadradinho:6.3,porção:25|amargo
t499|doc|Cocada branca|449|1.1|81.4|13.6|3.6||coco
t500|doc|Doce de abóbora, cremoso|199|0.9|54.6|0.2|2.3||
t501|doc|Doce de leite|306|5.5|59.5|6|0|colher de sopa:40|
t502|doc|Geleia, mocotó, natural|106|2.1|24.2|0.1|0||
t503|doc|Glicose de milho|292|0|79.4|0|0||
t504|doc|Maria mole|301|3.8|73.6|0.2|0.7||
t505|doc|Maria mole, coco queimado|307|3.9|75.1|0.1|0.6||
t506|doc|Marmelada|257|0.4|70.8|0.1|4.1||
t507|doc|Mel|309|0|84|0|0|colher de chá:3,colher de sopa:15|
t508|doc|Melado|297|0|76.6|0|0||
t509|doc|Quindim|411|4.7|46.3|24.4|3.2||
t510|doc|Rapadura|352|1|90.8|0.1|0||
t511|out|Café, pó, torrado|419|14.7|65.8|11.9|51.2|copo americano:150,copo de requeijão:240|
t512|out|Capuccino, pó|417|11.3|73.6|8.6|2.4||
t515|out|Gelatina, sabores variados, pó|380|8.9|89.2|0|0||
t518|out|Shoyu|61|3.3|11.6|0.3|0||
t520|out|Azeitona, preta, conserva|194|1.2|5.5|20.3|4.6||
t521|out|Azeitona, verde, conserva|137|0.9|4.1|14.2|3.8||
t522|out|Chantilly, spray, com gordura vegetal|315|0.5|16.9|27.3|0||
t523|out|Leite de coco|166|1|2.2|18.4|0.7||
t524|out|Maionese|302|0.6|7.9|30.5|0||
t525|lan|Acarajé|289|8.3|19.1|19.9|9.4||
t526|pre|Arroz carreteiro|154|10.8|11.6|7.1|1.5|colher de sopa:25,escumadeira:85,concha:100|
t527|pre|Baião de dois, arroz e feijão-de-corda|136|6.2|20.4|3.2|5.1||
t528|pre|Barreado|165|18.3|0.2|9.5|0.1||
t529|pre|Bife à cavalo, com contra filé|291|23.7|0|21.1|0||
t530|lan|Bolinho de arroz|274|8|41.7|8.3|2.7||
t531|pre|Camarão à baiana|101|7.9|3.2|6|0.4||
t532|pre|Charuto, de repolho|78|6.8|10.1|1.1|1.5||
t533|pre|Cuscuz de milho cozido|113|2.2|25.3|0.7|2.1|colher de sopa:12,fatia:135|
t534|pre|Cuscuz, paulista|142|2.6|22.5|4.6|2.4||
t535|pre|Cuxá, molho|80|5.6|5.7|3.6|3||
t536|pre|Dobradinha|125|19.8|0|4.4|0||
t537|pre|Estrogonofe de carne|173|15|3|10.8|0|colher de sopa:25,concha:170|
t538|pre|Estrogonofe de frango|157|17.6|2.6|8|0|colher de sopa:25,concha:170|
t539|pre|Feijão tropeiro mineiro|152|10.2|19.6|6.8|3.6||
t540|pre|Feijoada|117|8.7|11.6|6.5|5.1|colher de sopa:17,concha:140|
t541|pre|Frango, com açafrão|113|9.7|4.1|6.2|0.2||
t542|pre|Macarrão à bolonhesa|120|4.9|22.5|0.9|0.8|pegador:110,escumadeira:110|
t543|pre|Maniçoba|134|10|3.4|8.7|2.2||
t544|pre|Quibebe|86|8.6|6.6|2.7|1.7||
t545|pre|Salada, de legumes, com maionese|96|1.1|8.9|7|2.2||
t546|pre|Salada, de legumes, cozida no vapor|35|2|7.1|0.3|2.5||
t547|pre|Salpicão, de frango|148|13.9|4.6|7.8|0.4||
t548|pre|Sarapatel|123|18.5|1.1|4.4|0||
t549|pre|Tabule|57|2|10.6|1.2|2.1||
t550|pre|Tacacá|47|7|3.4|0.4|0.2||
t551|pre|Tapioca com manteiga|348|0.1|63.6|10.9|0|unidade:50|
t552|pre|Tucupi, com pimenta-de-cheiro|27|2.1|4.7|0.3|0.2||
t553|pre|Vaca atolada|145|5.1|10.1|9.3|2.3||
t554|pre|Vatapá|255|6|9.7|23.2|1.7||
t555|pre|Virado à paulista|307|10.2|14.1|25.6|2.2||
t556|pre|Yakisoba|113|7.5|18.3|2.6|1.1||
t557|leg|Amendoim, grão, cru|544|27.2|20.3|43.9|8|colher de sopa:17|
t558|leg|Amendoim torrado salgado|606|22.5|18.7|54|7.8|colher de sopa:17|
t559|leg|Ervilha, em vagem|88|7.5|14.2|0.5|9.7||
t560|leg|Ervilha, enlatada, drenada|74|4.6|13.4|0.4|5.1||
t561|leg|Feijão carioca cozido|76|4.8|13.6|0.5|8.5|colher de sopa:17,concha:140|
t562|leg|Feijão, carioca, cru|329|20|61.2|1.3|18.4||
t563|leg|Feijão, fradinho, cozido|78|5.1|13.5|0.6|7.5|colher de sopa:17,concha:140|
t564|leg|Feijão, fradinho, cru|339|20.2|61.2|2.4|23.6||
t565|leg|Feijão, jalo, cozido|93|6.1|16.5|0.5|13.9|colher de sopa:17,concha:140|
t566|leg|Feijão, jalo, cru|328|20.1|61.5|0.9|30.3||
t567|leg|Feijão preto cozido|77|4.5|14|0.5|8.4|colher de sopa:17,concha:140|
t568|leg|Feijão, preto, cru|324|21.3|58.8|1.2|21.8||
t569|leg|Feijão, rajado, cozido|85|5.5|15.3|0.4|9.3|colher de sopa:17,concha:140|
t570|leg|Feijão, rajado, cru|326|17.3|62.9|1.2|24||
t571|leg|Feijão, rosinha, cozido|68|4.5|11.8|0.5|4.8|colher de sopa:17,concha:140|
t572|leg|Feijão, rosinha, cru|337|20.9|62.2|1.3|20.6||
t573|leg|Feijão, roxo, cozido|77|5.7|12.9|0.5|11.5|colher de sopa:17,concha:140|
t574|leg|Feijão, roxo, cru|331|22.2|60|1.2|33.8||
t575|leg|Grão-de-bico, cru|355|21.2|57.9|5.4|12.4||
t576|leg|Guandu, cru|344|19|64|2.1|21.3||
t577|leg|Lentilha cozida|93|6.3|16.3|0.5|7.9|colher de sopa:17,concha:140|
t578|leg|Lentilha, crua|339|23.2|62|0.8|16.9||
t579|leg|Paçoca, amendoim|487|16|52.4|26.1|7.3||
t580|leg|Pé-de-moleque, amendoim|503|13.2|54.7|28|3.4||
t581|leg|Soja, farinha|404|36|38.4|14.6|20.2||
t582|leg|Soja, extrato solúvel, natural, fluido|39|2.4|4.3|1.6|0.4||
t583|leg|Soja, extrato solúvel, pó|459|35.7|28.5|26.2|7.3||
t584|leg|Tofu|64|6.6|2.1|4|0.8||
t585|leg|Tremoço, cru|381|33.6|43.8|10.3|32.3||
t586|leg|Tremoço, em conserva|121|11.1|12.4|3.8|14.4||
t587|noz|Amêndoa torrada|581|18.6|29.5|47.3|11.6||
t588|noz|Castanha-de-caju torrada|570|18.5|29.1|46.3|3.7|unidade:2.5|
t589|noz|Castanha-do-pará|643|14.5|15.1|63.5|7.9|unidade:4|castanha do brasil
t590|noz|Coco, cru|406|3.7|10.4|42|5.4||
t592|noz|Farinha de mesocarpo de babaçu, crua|329|1.4|79.2|0.2|17.9||
t593|noz|Gergelim, semente|584|21.2|21.6|50.4|11.9||
t594|noz|Linhaça|495|14.1|43.3|32.3|33.5||
t595|noz|Pinhão, cozido|174|3|43.9|0.7|15.6||
t596|noz|Pupunha, cozida|219|2.5|29.6|12.8|4.3||
t597|noz|Noz, crua|620|14|18.4|59.4|7.2||
u1|lei|Leite integral|61|3.1|4.8|3.3|0|copo americano:150,copo de requeijão:240|
u2|lei|Leite semidesnatado|50|3.3|4.8|2|0|copo americano:150,copo de requeijão:240|
u3|lei|Leite desnatado|34|3.4|5|0.1|0|copo americano:150,copo de requeijão:240|
u4|cer|Macarrão cozido|158|5.8|30.9|0.9|1.8|pegador:110,escumadeira:110|massa espaguete
u5|noz|Pasta de amendoim|598|22.2|22.3|51.4|5||manteiga de amendoim
u6|lei|Iogurte grego natural|73|9.9|3.9|1.9|0|colher de sopa:15,copo americano:150|
u8|lei|Cream cheese|350|6.2|5.5|34.4|0|colher de sopa:30|
u9|out|Whey protein em pó|352|78.1|6.3|1.6|3.1||suplemento proteina
u10|cer|Quinoa cozida|120|4.4|21.3|1.9|2.8||
i8500915|lan|Pizza de muçarela|281|14.6|29.8|11.3|1.7|fatia:100|mussarela queijo margherita marguerita
i8500914|lan|Pizza de calabresa|285|13.7|29.5|12.2|1.7|fatia:90|calabreza
i8500917|lan|Pizza portuguesa|247|11.8|22.4|12.2|1.6|fatia:125|
i8500916|lan|Pizza de presunto|285|13.7|29.5|12.2|1.7|fatia:110|
i6502403|lan|Mini pizza|252|10.2|33.7|8.2|1.7|unidade:105,fatia:52.5|brotinho
i8500910|lan|Calzone de queijo e carne|246|12.8|25.8|9.8|1.2|unidade:167|pizza fechada
i8500303|lan|Hambúrguer no pão|267|13.1|32.4|9.2|1.7|unidade:125,pedaço:62.5,unidade pequena:41.7|sanduiche burger mc big mac lanche
i8500304|lan|Cheeseburger|280|14.1|28.7|11.8|1.5|unidade:140|x-burger x-burguer xburguer x-salada sanduiche mc lanche
i8500305|lan|X-egg|269|13.3|17.4|16.1|0.6|unidade:175|eggsburger xegg hamburguer ovo lanche
i8500322|lan|X-tudo|280|14.1|28.7|11.8|1.5|unidade:140|xtudo hamburguer lanche
i8500302|lan|Cachorro-quente|272|8.7|24.8|15.2|1.1|unidade:125,pedaço:62.5,unidade pequena:41.7|hot dog hotdog dogao lanche
i8500313|lan|Misto-quente|265|16.3|18.3|13.8|0.9|unidade:85|sanduiche presunto queijo tostex
i8500307|lan|Bauru|229|13.7|14|13|0.8|unidade:125,unidade pequena:41.7|sanduiche
i8500308|lan|Sanduíche americano|237|10.1|16.8|14.2|1|unidade:135|lanche
i8500323|lan|Sanduíche natural de frango|246|11.2|25.6|10.8|1.5|unidade:120|lanche
i8500315|lan|Sanduíche de queijo|329|12.2|31.1|17.2|1.4|unidade:90,fatia:45|pao com queijo queijo quente
i8500319|lan|Sanduíche de mortadela|316|8.6|32.8|16.6|1.4|unidade:90,fatia:45|pao com mortadela
i8500316|lan|Sanduíche de salame|283|9|30.3|13.7|1.4|unidade:100,pedaço:50|pao com salame
i8570328|lan|Pão com manteiga|370|6.8|48.8|16.1|1.9|pão francês:60|pao na chapa
i8570330|lan|Pão com ovo|261|10.8|29.9|10.4|1.1||
i8500223|lan|Esfirra de carne|346|11.9|26.2|21.4|1.1|unidade:80,unidade pequena:60|esfiha sfiha
i8500224|lan|Esfirra de queijo|359|9.8|37.5|18.9|1.5|unidade:80|esfiha sfiha
i8500226|lan|Esfirra de frango|222|9.5|17.3|12.7|0.8|unidade:80,pedaço:40|esfiha sfiha
i8500211|lan|Quibe frito|275|13.4|16.5|16.9|0.9|unidade:50,pedaço:12|kibe
i8500207|lan|Risole|275|13.4|16.5|16.9|0.9|unidade:35,unidade pequena:12|rissole
i8500227|lan|Enroladinho de salsicha|275|13.4|16.5|16.9|0.9|unidade:27,unidade pequena:18|salgado
i8500203|lan|Croquete de carne|275|13.4|16.5|16.9|0.9|unidade:55,unidade pequena:10|salgado
i8500228|lan|Bolinho de aipim|213|6.3|18.5|13.1|2.7|unidade:45|mandioca salgado
i8500232|lan|Bolinho de bacalhau|214|16.7|7.7|12.7|0.8|unidade:60,unidade pequena:15|salgado
i8500210|lan|Torresmo|544|61.3|0|31.3|0|fatia:20,pacote:60,pedaço:10|pururuca
i8104904|lan|Frango empanado em pedaços|273|16.2|15.9|15.6|0.6|unidade:25|mini chicken
i8506801|lan|Quiche|283|10.3|13.8|20.4|0.6|fatia:113|
i8006101|lan|Crepe de carne|203|14|8.3|12.5|0.7|unidade:80|
i8500913|lan|Panqueca de carne|203|14|8.3|12.5|0.7|unidade:80,fatia:40|
i8501502|lan|Batata palito frita|264|2.9|33.6|13.6|3.4|porção:110,colher de sopa:25|fritas
i8501503|sal|Batata palha|546|5.2|54.5|35.2|4.5|pacote:80,colher de sopa:13.5,escumadeira:27|
i8002227|sal|Salgadinho de milho de pacote|559|5.1|55.4|35.3|2.8|pacote:84|chips fandangos doritos cheetos
i8002230|sal|Salgadinho sabor bacon|509|8.9|60.7|25.4|2.5|porção:20|baconzitos
i8002212|sal|Biscoito de polvilho salgado|437|4.5|38.4|29.1|0|unidade:3,pacote:30|sequilho
i8002236|sal|Biscoito salgado integral|412|11.5|60.9|16.1|10.2|unidade:5,pacote:200|bolacha
i8004801|sal|Biscoito recheado|472|6.4|70.5|19.6|3|unidade:13,pacote:200|bolacha trakinas passatempo negresco oreo bono
i8004809|doc|Alfajor|505|6.5|70.8|22.6|2.4|unidade pequena:13|
i6907201|sal|Barra de cereais|353|3.2|69.4|8.6|2.3|unidade:25,pedaço:12.5|barrinha
i8501202|sal|Pipoca pronta, doce ou salgada|468|6.6|62.5|23.3|6|pacote:20,porção:30|
i6900702|doc|Chocolate em barra|535|7.7|59.4|29.7|3.4|quadradinho:6.3,porção:25,barra:170|tablete lacta garoto nestle
i6900904|doc|Trufa de chocolate|488|3.6|49.1|36.3|4.6|unidade:30|bombom
i6900706|doc|Confete de chocolate|492|4.3|71.2|21.1|2.8|pacote:104|m&m mm disqueti
i6905801|doc|Ovo de Páscoa|535|7.7|59.4|29.7|3.4|pedaço:6.3,ovo de 240 g:240|chocolate
i6900603|doc|Bala|394|0|98|0.2|0|unidade:5,pacote:170|dura drops
i6900604|doc|Bala de caramelo|382|4.6|77|8.1|0|unidade:5.9,pacote:160|toffee
i6900610|doc|Jujuba|375|0|93.5|0.1|0.2|unidade:5,pacote:200|bala goma
i6900607|doc|Pirulito|394|0|98|0.2|0|unidade:10|
i6900601|doc|Chiclete|396|0|98.9|0|0.1|unidade:1.5|goma mascar
i6905401|doc|Algodão-doce|387|0|100|0|0||
i6903601|doc|Brigadeiro|334|7.5|54.9|10.1|0.2|unidade:15,colher de sopa:50|negrinho festa
i6903203|doc|Paçoca|472|10.3|64|21.5|3.9|unidade:30,colher de sopa:50|pacoquinha amendoim
i6903202|doc|Pé de moleque|474|9.1|69.2|17.9|2.4|unidade:17|amendoim
i6903209|doc|Amendoim com chocolate|519|13.1|49.7|33.5|4.7|pacote:20,colher de sopa:50|
i6903101|doc|Cocada|405|1|75.7|12.5|1.6|unidade:70,colher de sopa:50|coco
i6903901|doc|Queijadinha|405|1|75.7|12.5|1.6|unidade:35|coco
i6901211|doc|Goiabada|291|0.8|74.3|0.3|1.6|fatia:60,colher de sopa:50|doce goiaba
i6902601|doc|Pudim|131|5.6|15.4|5.1|0|unidade:130,colher de sopa:50,copo americano:90|flan danette
i6901002|doc|Mousse de chocolate|332|5.1|32.2|21.9|1.2|taça:140,colher de sopa:50|musse
i6904202|doc|Pavê|306|4.9|21.6|22.2|0.4|fatia:85,colher de sopa:35,copo americano:60|
i6906001|doc|Arroz-doce|108|3|18.8|2.3|0.1|colher de sopa:40,copo americano:120|
i8501903|doc|Canjica|146|4|24.4|3.9|2.4|copo americano:180,colher de sopa:25|mungunza
i6905001|doc|Churros|402|3|45.9|23.4|0.8|unidade:59,unidade pequena:44.3|churro
i6903701|doc|Bomba com creme|339|6.3|18.5|26.9|0.5|unidade:50|eclair
i6903801|doc|Mil-folhas|440|2.4|43.2|29|0.4|unidade:140|
i8003701|doc|Sonho com creme|379|6|48.1|18.2|1.3|unidade pequena:20|
i8002001|doc|Rosca doce com cobertura|423|4.5|55.5|20.6|1.1|unidade:60|donut rosquinha
i6908501|doc|Suspiro|358|6.2|85.9|0.1|0|unidade:10,unidade pequena:6|merengue
i6907401|doc|Rabanada|293|4.7|31.3|16.6|0.5|unidade:60,pedaço:15|natal
i8000234|doc|Panetone|356|7.5|58|10.4|2.1|fatia:45|natal chocotone
i8000229|doc|Pão de mel|508|4.5|85|18.3|1.9|unidade pequena:11.8|
i8000201|doc|Pão doce|355|5.1|55.8|13.1|2|unidade:50,fatia:25,unidade pequena:38|
i8000240|doc|Croissant|455|8|46.8|26.3|1.8|unidade:80|
i8004201|doc|Bolo de cenoura|345|4.2|44.3|17.3|1.6|fatia:60|
i8003801|doc|Bolo de chocolate sem cobertura|313|8.7|58.3|6|1.8|fatia:60|
i8004001|doc|Bolo de frutas|361|4.8|58.3|13.2|2.4|fatia:60|laranja
i8010601|doc|Bolo de banana|300|3.9|52.1|9.1|1.7|fatia:70|
i8004601|doc|Bolo simples|287|6.9|55.3|4.2|0.7|fatia:60|trigo
i6900501|doc|Sorvete de massa|206|3.6|25.1|11|0.9|bola:80,copo americano:150|casquinha kibon
i6900502|doc|Picolé de fruta|79|0|19.2|0.2|0|unidade:65|
i6904807|doc|Geladinho|123|0.1|32.5|0.1|0.5|unidade:110|sacole chup dindin
i8507801|doc|Açaí com granola|110|0.7|21.5|3.7|1.7|copo americano:284|tigela
i6905603|doc|Creme de chocolate|350|4.6|62.9|8.9|2.8|unidade:72,colher de sopa:20|ioio nutella
i7901101|doc|Chantilly|276|2.9|12.4|24.6|0|colher de sopa:25|
i6907501|beb|Milk-shake|161|3.1|23.5|6.4|0.8|copo americano:150,copo grande:300,garrafa:500|milkshake
i8302415|beb|Vinho|85|0.1|2.6|0|0|taça:150,copo americano:150|tinto branco
i8301201|beb|Espumante|82|0.1|2.6|0|0|copo americano:150|champanhe
i8300801|beb|Vodca|217|0|0|0|0|dose:50|vodka
i8301001|beb|Uísque|230|0|0|0|0|dose:50|whisky
i8301901|beb|Licor|283|0|33.6|0|0|dose:50|
i8300501|beb|Batida de fruta com álcool|187|0.5|22.1|3.7|0.3|dose:50,copo americano:150|coquetel pina colada
i8205901|beb|Bebida energética|45|0.3|11|0.1|0|unidade:500,lata:350|red bull monster energetico
i6900822|beb|Achocolatado pronto de caixinha|83|3.2|10.4|3.4|0.8|caixinha:200|toddynho nescau
i8500414|beb|Suco de maracujá|60|0.7|14.5|0.2|0.2|copo americano:150,copo de requeijão:240,lata:350|
i8500413|beb|Suco de manga|51|0.1|13.1|0.1|0.3|copo americano:150,copo de requeijão:240,lata:350|
i8500402|beb|Suco de abacaxi|53|0.4|12.9|0.1|0.2|copo americano:150,copo de requeijão:240|
i8500406|beb|Suco de goiaba|62|0.4|15.6|0.1|0.8|copo americano:150,copo de requeijão:240,lata:350|
i8500416|beb|Suco de morango|59|0.6|14.5|0.1|0.2|copo americano:150,copo de requeijão:240,lata:350|
i8500601|beb|Refresco adoçado|47|0|11.9|0|0.2|copo americano:150,copo de requeijão:240|suco caixinha po tang
i8500503|beb|Vitamina de banana|93|2.5|16.4|2.3|0.6|copo americano:150,copo de requeijão:240|
i8500506|beb|Vitamina de abacate|100|2.7|12.8|4.6|1.3|copo americano:150,copo de requeijão:240|
i8501303|beb|Café com leite|31|1.7|2.6|1.7|0.2|copo americano:150,copo de requeijão:240|pingado media
i8501305|beb|Cappuccino pronto|28|0.3|5.2|0.8|0.1|xícara de café:50,copo americano:150|capuccino
i7901301|lei|Leite fermentado adoçado|69|3|14.5|0.1|0|unidade:80|yakult
i7901201|lei|Iogurte de fruta|99|3.5|14.6|3.5|2.1|colher de sopa:15,copo americano:150,copo de requeijão:240|danone
i7902901|lei|Requeijão|231|10.6|7|17.6|0|colher de sopa:30|catupiry
i7902005|lei|Queijo coalho|373|24.5|0.7|30.3|0|espetinho:46,fatia:45|espetinho
i7902501|lei|Queijo provolone|351|25.6|2.1|26.6|0|fatia:25|
i7902801|lei|Queijo processado cremoso|349|7.5|2.7|34.9|0|unidade:20|polenguinho
i8101005|car|Bacon|541|37|1.4|41.8|0|fatia:15|toucinho
i8102101|car|Salsicha|321|9.7|3.6|29.5|0|unidade:31,fatia:19,colher de sopa:22|
i8102701|car|Salame fatiado|336|21.9|2.4|25.9|0|fatia:20|
i8102801|car|Peito de peru fatiado|126|17.5|2|4.8|0.2|fatia:10|blanquet
i8501104|car|Costela bovina|365|22.6|0|29.8|0|pedaço:40,colher de sopa:30|churrasco
i8503801|car|Churrasco de carne bovina|204|30.7|0|9|0|espetinho:46|
i8504501|pre|Sopa de legumes com carne|29|1.6|3.8|0.8|0.6|cumbuca:300,copo americano:130|
i8504201|pre|Sushi|147|5.6|29.2|0.5|0.9|unidade:30|japones
i8500904|pre|Lasanha|159|10.8|12.3|7.3|1.1|pedaço:190,escumadeira:170|bolonhesa
i8500906|pre|Canelone|121|5.9|9.2|6.8|1|unidade:45|
i8500905|pre|Nhoque de queijo|191|9.3|8.5|13.2|0.3|colher de sopa:30,escumadeira:100|gnocchi
i8500909|pre|Ravióli com molho|95|5.5|12.6|2.6|1.2||capeleti
i6504801|pre|Miojo pronto|190|5.6|25.5|7.2|1.2|pegador:110,pacote pronto:320|macarrao instantaneo lamen
i8506501|pre|Omelete|242|11|1|21.3|0|unidade:65,fatia:10,pedaço:25|ovo
i8502701|pre|Risoto de frango|113|6.7|17.2|2|1.1|colher de sopa:25,escumadeira:85|
i8507001|pre|Tutu de feijão|124|5.4|22.3|1.6|4|colher de sopa:35,escumadeira:140|
i8507301|pre|Caldo verde|95|3.5|14.2|2.9|2.1|caneca:130|
i8503203|pre|Caldo de feijão|75|4.8|10.3|1.8|2.2|cumbuca:300,copo americano:130|
i8506401|pre|Moqueca|130|13.6|1.7|7.5|0.2|colher de sopa:25|peixe
i6503501|pre|Purê de batata|115|1.8|17.8|4.4|1.8|colher de sopa:45,escumadeira:80|
i8500802|pre|Salada de batata com maionese|210|2.7|12.6|16.8|1.4|colher de sopa:38,escumadeira:90|
i8504401|fru|Salada de frutas|51|0.6|13.3|0.1|1.7|colher de sopa:38,escumadeira:76,copo americano:150|
i6504101|cer|Granola|388|9.5|73.8|6.3|8.5|colher de sopa:10,copo americano:80|
i6500902|cer|Cereal matinal açucarado|377|4.7|88.8|0.7|2.1|pacote:20,colher de sopa:4,copo americano:25|sucrilhos
i8000103|cer|Pão de hambúrguer|279|9.5|49.5|4.3|2.1|unidade:70,fatia:35|
i8000237|cer|Bisnaguinha|310|10.9|52|6.5|2|unidade:18|pao
i6905101|pre|Pamonha pronta|171|2.6|30.7|4.8|2.4|unidade:160,fatia:40|milho
u2706092|lan|Nuggets de frango|307|15.9|14.9|20.4|0.9|unidade:16|empanado
u2707003|lan|Sanduíche de frango frito|281|12.2|27.5|13.5|1.7|unidade:140|lanche mcchicken
u2709461|lan|Batata frita de lanchonete|312|3.4|41.4|14.7|3.8|porção pequena:110,porção média:145,porção grande:180|mc fritas
u2709465|lan|Batata frita com queijo|260|3.3|29.8|14.2|2.6|porção pequena:169,porção média:222,porção grande:276|cheddar
u2710055|lan|Anéis de cebola fritos|352|4.2|39.9|19.8|2.6|anel:10,porção:120|onion rings
u2708713|lan|Empanada de frango|309|12.6|27.4|16.5|1.6|unidade:130,unidade pequena:35|empada salgado
u2708711|lan|Empanada de carne|333|12.1|27.4|19.2|1.6|unidade:130,unidade pequena:35|empada salgado
u2708008|lan|Pizza doce|204|1.8|32.4|7.5|1.7|pedaço:108|chocolate
u2708515|lan|Taco de carne com queijo|249|15.5|15.3|13.9|2.1|unidade:105|mexicano
u2708537|lan|Burrito de carne|219|11.1|23.9|8.5|2.5|unidade:220|mexicano
u2708577|lan|Nachos com queijo|266|4.5|27.8|15.7|2|porção:250|mexicano
u2708206|sal|Doritos sabor queijo|519|7.4|60.8|27.4|5.1|pacote pequeno:28,pacote médio:57,pacote grande:85|salgadinho nacho
u2708203|sal|Cheetos de queijo|567|5.5|54.5|36.5|0.8|pedaço:2,pacote pequeno:28,pacote médio:57,pacote grande:85|salgadinho cheetos
u2709423|sal|Batata chips sabor churrasco|487|6.5|55.9|31.1|3.8|pacote pequeno:28,pacote médio:57,pacote grande:85|ruffles salgadinho
u2708227|sal|Pipoca de micro-ondas com manteiga|518|9.1|55|30.6|10.2|pacote:85|
u2708217|sal|Pipoca de cinema com manteiga|656|5|31.6|58.8|5.4|saco pequeno:112,saco médio:182,saco grande:238|
u2708238|sal|Pipoca doce pronta|531|5.5|61|30.2|6.1|pacote pequeno:28,pacote médio:57,pacote grande:85|
u2707909|sal|Cookie com gotas de chocolate|492|5.1|65.4|24.7|2|unidade:30|biscoito
u2707920|sal|Biscoito de chocolate recheado, tipo Oreo|464|5.2|71|19.1|2.9|unidade:14|bolacha negresco
u2707904|doc|Brownie|405|4.8|63.9|16.3|2.1|unidade:50|chocolate
u2707916|doc|Marshmallow com chocolate e biscoito|421|4|67.7|16.9|2|unidade:30|nha benta teta
u2710341|doc|Chocolate recheado com caramelo|474|6.4|66.4|21|2|pedaço:8,barrinha:45|bombom
u2707866|doc|Bolo de chocolate com cobertura|345|3.3|52.3|15.2|1.6|fatia:115,unidade pequena:90|cupcake aniversario
u2708000|doc|Torta de limão|280|2.4|31.5|16.2|0.7|fatia:150|
u2708005|doc|Torta de chocolate|291|2.8|32.5|16.7|0.7|fatia:150|
u2708003|doc|Torta de morango|289|2.9|44.2|11.6|2.2|fatia:150|
u2707995|doc|Torta de maçã|296|2.7|37.5|15.3|1.8|fatia:150|
u2708073|doc|Donut com chocolate|416|5.1|51|21.7|1.9|unidade:75|rosquinha
u2705641|doc|Picolé com cobertura de chocolate|329|4.4|25.2|23.9|1.5|unidade:75|magnum
u2705650|doc|Casquinha de baunilha|189|4.9|31.4|4.9|0.4|unidade:125|sorvete mc
u2705661|doc|Sundae de chocolate|243|3.7|31.9|11.2|1.1|unidade:180|sorvete
u2705632|doc|Sorvete de chocolate|216|3.8|28.2|11|1.2|bola:120|
u2708304|doc|Panqueca americana|282|7.4|35.3|12.1|2.1|unidade:50|
u2709733|out|Ketchup|109|1.1|27.1|0.3|0.3|sachê:10,colher de sopa:17|catchup molho
u2710085|out|Mostarda|69|4.3|5.3|3.4|4.3|sachê:5,colher de sopa:15|molho
u2709750|out|Molho barbecue|172|0.8|40.8|0.6|0.9|sachê:9,colher de sopa:17|churrasco
u2710202|out|Molho de mostarda e mel|464|0.9|23.3|40.8|0.4|sachê:44,colher de sopa:15.6|
`;
const FOODS = FOOD_RAW.trim().split('\n').map(l => { const [id, cat, n, kc, p, c, f, fb, m, s] = l.split('|'); return { id, cat, n, kc: +kc, p: +p, c: +c, f: +f, fb: +fb, m: m ? m.split(',').map(x => { const [a, b] = x.split(':'); return [a, +b]; }) : [], s }; });
const FOODPOP = ["t3","t561","t410","t488","t53","u1","t182","t377","t88","t7","u4","t326","t463","t222","t471","t1","t567","u9","t91","t157","t551","t448","t490","t52","i8500915","i8500304","t386","t495","i6903601","t480","u2709461","i6900501"];
