clientes = []

def cadastrar():
    nome = input("Digite o nome: ")
    clientes.append(nome)
    print('Cliente criado com sucesso!')

def listar():
    if len(clientes) == 0:
        print('Nenhum cliente cadastrado.')
    else:
        print("\n--- LISTA DE CLIENTES ---")
        for i, nome in enumerate(clientes, start=1):
            print(f"{i} - {nome}")

def remover():
    listar()
    if len(clientes) > 0:
        try:
            pos = int(input("Digite o número do cliente para remover: "))
            if 1 <= pos <= len(clientes):
                removido = clientes.pop(pos - 1)
                print(f"{removido} removido com sucesso!")
            else:
                print('Número inválido!')
        except:
            print('Digite apenas números!')

while True:
    print("\n===== SISTEMA DE CLIENTES =====")
    print("1 - Cadastrar cliente")
    print("2 - Listar clientes")
    print("3 - Remover cliente")
    print("4 - Sair")

    opcao = input("Escolha: ")

    if opcao == '1':
        cadastrar()

    elif opcao == '2':
        listar()

    elif opcao == '3':
        remover()

    elif opcao == '4':
        print('Encerrando Sistema...')
        break

    else:
        print('Opção inválida')
