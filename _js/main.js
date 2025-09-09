function validarFormulario() {
    const nomeRegex = /^[a-zA-Z\s]+$/;
    const cpfRegex =  /^\d{3}\.\d{3}\.\d{3}\-\d{2}+$/;

    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").valucpf

    if (!nomeRegex.test(nome)) {
        alert("Nome inválido. use apenas letras e espaços.");
        return false;
    }

    if (!cpfRegex.test(cpf)) {
        alert("cpf inválido. cpf errado.");
        return false;
    }


    return true;
}