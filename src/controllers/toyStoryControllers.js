import dados from "./../models/dados.js";
const { personagens } = dados;
 
const getAllPersonagens = (req, res) => {
    const resultado = personagens;

    res.status(200).json({
        total: resultado.lenght,
        personagens: resultado
    })
} 

const geTById = (req, res) => {
    let id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

    res.status(200).json ({
        success: true,
        personagem: personagem

    });
}

const createPersonagens = (req, res) => {
    const {id, nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body;

    if (!nome || !tipo) {
        return res.status(400).json({
            success : false,
            message: "Nome e tipo são obrigatórios!!!"
        });
    }
    
    const novoPersonagem = {
       id: personagens.length + 1,
        nome: nome, 
        tipo: tipo,
        anoFabricacao: anoFabricacao,
        cor: cor,
        quantidadeEstoque: quantidadeEstoque,
    }
    
    //Push no array 
    personagens.push(novoPersonagem);
    
    res.status(201).json ({
        success: true,
        message: "Barbie cadastrado com sucesso!",
        personagem: novoPersonagem
    });
    
}

const personagemDelete = (req, res) => {
    let id = parseInt(req.params.id);
  
    const removerPersonagem = personagens.find((p) => p.id === id);
  
    if (!removerPersonagem) {
      return res.status(404).json({
        success: false,
        message: `Esse personagem não existe ${id}!`,
      });
    }
    const filtroPersonagens = personagens.filter((personagem) => personagem.id !== id);
  
    personagens.splice(0, personagens.length, ...filtroPersonagens);
  
    res.status(200).json({
      success: true,
      message: `Personagem removido com sucesso!`,
    });
  }

  const updatePersonagem = (req, res) => {
    //Lógica para atualizar a barbie
    const id = parseInt(req.params.id);

    //Body para dados novos
    const {nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body;

    const idParaEditar = id;

    //Verificar o id 
    if (isNaN(idParaEditar)) {
        return res.status(400).json({
            success: false,
            message: "O id deve ser um número válido!!!"
        })
    }

    //Verificar se a barbie/id  existe
    const personagemExiste = personagens.find(personagem => personagem.id === idParaEditar);

    if (!personagemExiste) {
        return res.status(404).json({
            success:false,
            message: `Personagem com Id: ${id}, não existe`
        })
    }
    //Após todos os cenários, atualiza a barbie

    //  Laço com map
    const personagensAtualizados = personagens.map(personagem => personagem.id === idParaEditar ? {
        ...personagem,
        ...(nome && { nome }),
        ...(tipo && {tipo}),
        ...(anoFabricacao && {anoFabricacao: parseInt(anoFabricacao)}),
        ...(cor && {cor}),
        ...(quantidadeEstoque && {quantidadeEstoque: parseInt(quantidadeEstoque)})
    } : personagem)


    //Atualizando o arry com splice 
    personagens.splice(0, personagens.length, ... personagensAtualizados);

    const personagemNova = personagens.find(personagem => personagem.id === idParaEditar);

    res.status(200).json({
        success: true,
        message: `Dados do personagem ID ${idParaEditar} atualizados com sucesso!`,
        personagem: personagemNova
    })
}
export { getAllPersonagens, geTById, createPersonagens, personagemDelete, updatePersonagem};