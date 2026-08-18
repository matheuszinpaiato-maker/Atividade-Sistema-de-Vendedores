const cadastro = require("./mockup.vendedores");

const cadastrar = (matricula, nome, salario, comissao) => {
    let vendedor = {
        matricula,
        nome,
        salario,
        comissao
    };

    cadastro.push(vendedor);
};

const listar = () => {
    cadastro.forEach((vendedor, indice) => {
        console.log(indice, vendedor);
    });
};

const buscar = (busca) => {
    let resultado = [];

    cadastro.forEach((vendedor) => {
        if (
            JSON.stringify(vendedor)
                .toLowerCase()
                .includes(busca.toLowerCase())
        ) {
            resultado.push(vendedor);
        }
    });

    console.log(resultado);
};

const excluir = (indice) => {
    cadastro.splice(indice, 1);
};

const buscarPorNome = (nome) => {
    let resultado = [];

    cadastro.forEach((vendedor) => {
        if (vendedor.nome.toLowerCase().includes(nome.toLowerCase())) {
            resultado.push(vendedor);
        }
    });

    console.log(resultado);
};

const buscarPorMatricula = (matricula) => {
    let resultado = cadastro.find((vendedor) => {
        return String(vendedor.matricula) === String(matricula);
    });

    console.log(resultado)
};

const excluirPorMatricula = (matricula) => {
    let indice = cadastro.findIndex((vendedor) => {
        return String(vendedor.matricula) === String(matricula);
    });

    if (indice !== -1) {
        cadastro.splice(indice, 1);
};
}
console.log("=== CADASTRAR ===");
cadastrar(5, "Auradias", 4000, 0.20);

console.log("=== LISTAR ===");
listar();

console.log("=== BUSCAR ===");
buscar("Aura");

console.log("=== BUSCAR POR MATRÍCULA ===");
buscarPorMatricula(3);

console.log("=== BUSCAR POR NOME ===");
buscarPorNome("Aura");

console.log("=== EXCLUIR POR MATRÍCULA ===");
excluirPorMatricula(2);

console.log("=== LISTAR APÓS EXCLUSÃO ===");
listar();