# 📚 Sistema de Gerenciamento de Biblioteca

> Projeto integrador para um sistema de gerenciamento de empréstimos para biblioteca desenvolvido em Java, aplicando conceitos fundamentais de Programação Orientada a Objetos (POO).

![Java](https://img.shields.io/badge/Java-17+-orange?style=flat-square&logo=java)
![POO](https://img.shields.io/badge/Paradigma-POO-blue?style=flat-square)

## 📋 Sobre o Projeto

Este projeto consiste em um sistema de gerenciamento de biblioteca que permite o controle de livros, usuários e empréstimos através de uma interface de console. O sistema foi desenvolvido como parte de um trabalho acadêmico de Programação Orientada a Objetos, aplicando conceitos como herança, polimorfismo, encapsulamento e abstração.

### 🎯 Objetivo

Desenvolver um sistema completo de gerenciamento de empréstimos para biblioteca que demonstre a aplicação prática dos principais conceitos de POO em Java, incluindo:

- ✅ Classes e Objetos
- ✅ Encapsulamento
- ✅ Herança
- ✅ Polimorfismo
- ✅ Abstração
- ✅ Agregação
- ✅ Coleções (List)

## 🚀 Funcionalidades

### Principais Recursos

- **📖 Gerenciamento de Livros**
  - Cadastro de livros com informações completas (título, autor, ISBN, categoria)
  - Listagem de livros (todos ou apenas disponíveis)
  - Controle de disponibilidade automático

- **👥 Cadastro de Usuários**
  - Suporte para dois tipos de usuários: Estudantes e Bibliotecárias
  - Validação de CPF e email
  - Informações específicas por tipo de usuário

- **🔄 Controle de Empréstimos**
  - Realização de empréstimos com validações de regras de negócio
  - Devolução de livros com cálculo de atraso
  - Histórico completo de empréstimos por usuário

- **📊 Relatórios e Consultas**
  - Consulta de histórico de empréstimos
  - Listagem de empréstimos ativos
  - Verificação de atrasos

## 📐 Estrutura de Classes

### Diagrama de Classes

```
┌─────────────────┐
│     Livro       │
├─────────────────┤
│ - id            │
│ - titulo        │
│ - autor         │
│ - disponivel    │
│ - dataCadastro  │
└─────────────────┘

┌─────────────────┐
│     Autor       │
├─────────────────┤
│ - id            │
│ - nome          │
│ - dataNascimento│
└─────────────────┘

┌─────────────────────┐
│   Usuario (abstract)│
├─────────────────────┤
│ - id                │
│ - nome              │
│ - cpf               │
│ - email             │
│ - telefone          │
└─────────────────────┘
         △
         │
    ┌────┴────┐
    │         │
┌───┴───┐ ┌──┴────────┐
│Estudante│ │Bibliotecaria│
├────────┤ ├───────────┤
│-matricula│ │-numeroFunc│
│- curso  │ │           │
└────────┘ └───────────┘

┌─────────────────┐
│   Emprestimo    │
├─────────────────┤
│ - id            │
│ - livro         │
│ - nomeUsuario   │
│ - dataEmprestimo│
│ - dataDevolucao │
└─────────────────┘

┌──────────────────────────┐
│      Biblioteca          │
├──────────────────────────┤
│ - livros: List<Livro>    │
│ - autores: List<Autor>   │
│ - usuarios: List<Usuario>│
│ - emprestimos: List<...> │
├──────────────────────────┤
│ + cadastrarLivro()       │
│ + cadastrarUsuario()     │
│ + realizarEmprestimo()   │
│ + devolverLivro()        │
└──────────────────────────┘
```

### Relacionamentos

- **Agregação**: Biblioteca agrega Livros, Autores, Usuários e Empréstimos
- **Composição**: Livro possui Autor
- **Herança**: Estudante e Bibliotecaria herdam de Usuario
- **Associação**: Emprestimo associa Livro e Usuario

## ⚖️ Regras de Negócio

### Empréstimos

- ✅ Máximo de **3 livros** por usuário simultaneamente
- ✅ Prazo de **14 dias** para devolução
- ✅ Usuários com empréstimos em atraso não podem realizar novos empréstimos
- ✅ Livros devem estar disponíveis para empréstimo

### Validações

- ✅ Usuário deve estar cadastrado no sistema
- ✅ Livro deve estar disponível
- ✅ Todos os campos obrigatórios devem ser preenchidos
- ✅ CPF deve ter 11 dígitos
- ✅ Email deve conter @

## 🛠️ Tecnologias Utilizadas

- **Java 17+** - Linguagem de programação
- **Collections Framework** - Gerenciamento de dados em memória
- **LocalDate** - Manipulação de datas
- **Scanner** - Interface de console

## 💻 Como Executar

### Pré-requisitos

- Java JDK 17 ou superior instalado
- IDE Java (Eclipse, IntelliJ IDEA, VS Code) ou terminal

### Passos para Execução

1. Clone o repositório:
```bash
git clone https://github.com/lenoln-io/poo-projeto-livraria.git
cd poo-projeto-livraria
```

2. Compile o projeto:
```bash
javac -d bin src/**/*.java
```

3. Execute a aplicação:
```bash
java -cp bin Main
```

## 📱 Interface do Sistema

### Menu Principal

```
===============================
    SISTEMA DE BIBLIOTECA
===============================
1. Cadastrar Livro
2. Listar Livros
3. Cadastrar Usuário
4. Realizar Empréstimo
5. Devolver Livro
6. Consultar Histórico
7. Sair
===============================
Digite sua opção: _
```

## 🔄 Fluxos Principais

### Realizar Empréstimo

1. Sistema exibe livros disponíveis automaticamente
2. Usuário informa o ID do livro desejado
3. Sistema valida disponibilidade do livro
4. Usuário informa seu nome completo
5. Sistema busca e valida o usuário
6. Sistema verifica regras de negócio (limite de 3 livros, atrasos)
7. Empréstimo é registrado e livro marcado como indisponível
8. Sistema calcula e exibe data de devolução (+14 dias)

### Devolver Livro

1. Sistema lista empréstimos ativos
2. Usuário informa o ID do empréstimo
3. Sistema calcula se há atraso
4. Livro é marcado como disponível
5. Sistema exibe confirmação (com aviso de atraso, se houver)

## 📊 Requisitos Funcionais

| ID | Requisito | Descrição |
|---|---|---|
| RF01 | Cadastrar Livro | Permite cadastrar livros com título, autor, ISBN, categoria e quantidade |
| RF02 | Listar Livros | Exibe todos os livros ou apenas os disponíveis |
| RF03 | Cadastrar Usuário | Cadastra estudantes ou bibliotecárias com dados específicos |
| RF04 | Realizar Empréstimo | Registra empréstimo respeitando todas as regras de negócio |
| RF05 | Devolver Livro | Processa devolução e calcula atrasos |
| RF06 | Consultar Histórico | Exibe histórico de empréstimos por usuário |

## 🎓 Conceitos de POO Aplicados

### Encapsulamento
- Atributos privados com getters e setters
- Validações nos métodos de acesso

### Herança
- Classe abstrata `Usuario`
- Classes concretas `Estudante` e `Bibliotecaria`

### Polimorfismo
- Tratamento polimórfico de diferentes tipos de usuários
- Sobrescrita de métodos

### Abstração
- Classe abstrata `Usuario` define contrato comum
- Implementações específicas nas subclasses

### Agregação
- Classe `Biblioteca` agrega coleções de objetos
- Relacionamento "tem-um" entre classes

## 📝 Tratamento de Erros

O sistema implementa tratamento robusto de erros para:

- ❌ Opções inválidas no menu
- ❌ IDs não numéricos
- ❌ Campos vazios
- ❌ CPF inválido
- ❌ Email sem @
- ❌ Livro indisponível
- ❌ Usuário não cadastrado
- ❌ Limite de empréstimos excedido
- ❌ Empréstimos em atraso

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido como projeto acadêmico de Programação Orientada a Objetos.

---

⭐ Se este projeto foi útil para você, considere dar uma estrela!
