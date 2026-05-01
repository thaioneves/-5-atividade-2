let numero

do {
    numero=prompt('Querido usuário, digite um número entre 0 e 10')
} while (numero<0||numero>10);

if (numero>5) {
        alert('O número digitado é maior que 5')
    } else {
        if (numero<5) {
            alert('O número digitado é menor que 5')
        } else {
            alert('O número digitado é igual a 5')
        }
    }
    