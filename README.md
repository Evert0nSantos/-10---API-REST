# Clínica Veterinária 

**Autor:** Everton Gabriel Dos Santos

---

## Descrição e Objetivo

Este projeto simula o fluxo de uma clínica veterinária, permitindo listar, cadastrar e deletar pets. O objetivo é praticar o consumo de APIs REST públicas, destacando a utilização da:

**Dog CEO API** → fornece imagens aleatórias de cães.  
**TheCatAPI** → fornece imagens aleatórias de gatos.  
**localStorage** → utilizado para armazenar localmente os pets cadastrados, garantindo que os IDs funcionem corretamente ao cadastrar e deletar.

---

## Tecnologias Utilizadas

* HTML5  
* CSS3  
* JavaScript  
* Dog CEO API  
* TheCatAPI  
* localStorage  

---

## Tabela de Requisições / Funcionalidades

| Página             | Método | Endpoint / Fonte                        | Observação                              |
|------------------- |--------|----------------------------------------|------------------------------------------|
| `index.html`       | GET    | `https://dog.ceo/api/breeds/image/random` | Imagem aleatória de cão               |
| `index.html`       | GET    | `https://api.thecatapi.com/v1/images/search` | Imagem aleatória de gato           |
| `cadastrar.html`   | POST   | localStorage                             | Armazena os dados do pet localmente    |
| `deletar.html`     | DELETE | localStorage                             | Remove o pet pelo ID                   |

---

## Créditos

- Dog CEO API  
- TheCatAPI  
- MDN Web Docs — Fetch API  
- ChatGPT  
- W3Schools  
