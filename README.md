# Clínica Veterinária 

**Autor:** Everton Gabriel Dos Santos

---

##  Descrição e Objetivo

Este projeto simula o fluxo de uma clínica veterinária, permitindo listar, cadastrar e deletar pets. O objetivo é praticar o consumo de APIs REST públicas, destacando a utilização da:

**Dog CEO API** → fornece imagens aleatórias de cães.  
**TheCatAPI** → fornece imagens aleatórias de gatos.  
**JSONPlaceholder** → utilizada como mock para simular operações de cadastro e exclusão de pets.


## Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript 
* Dog CEO API
* ApiCat
* MyFakeAPI

---

##  Tabela de Requisições

| Página             | Método | Endpoint                                     | Observação                             |
|--------------------|--------|----------------------------------------------|----------------------------------------|
| `index.html`       | GET    | `https://dog.ceo/api/breeds/image/random`    | Imagem aleatória de cão                |
| `index.html`       | GET    | `https://api.thecatapi.com/v1/images/search` | Imagem aleatória de gato               |
| `cadastrar.html`   | POST   | `https://jsonplaceholder.typicode.com/posts` | Simula cadastro de pet                 |
| `deletar.html`     | DELETE | `https://jsonplaceholder.typicode.com/posts/ID` | Simula remoção por ID               |

## Créditos

- Dog CEO API  
- TheCatAPI
- JSONPlaceholder
- MDN Web Docs — Fetch API  
- ChatGPT  
- W3Schools  