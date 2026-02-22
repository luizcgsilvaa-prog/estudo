

while True:
    print("\n   Olá bem vindo a calculadora")
    print("1 - Somar")
    print("2 - Subtrair")
    print("3 - Multiplicar")
    print("4 - Divisao")
    print("5 - Sair")

    opcao = input('Escolha : ')
    
    if opcao == '1':
        n1 = int(input('Digite 1º N : '))
        n2 = int(input('Digite 2º N : '))
        print("a Soma é : ",n1+n2)
        
    elif opcao == '2':
        n1 = int(input('Digite 1º N : '))
        n2 = int(input('Digite 2º N : '))
        print("a Subtração é : ",n1-n2)
        
    elif opcao == '3':
        n1 = int(input('Digite 1º N : '))
        n2 = int(input('Digite 2º N : '))
        print("a Multiplicação é : ",n1*n2)
        
    elif opcao == '4':
        n1 = int(input('Digite 1º N : '))
        n2 = int(input('Digite 2º N : '))
        print("a Divisão é : ",n1/n2)
        
    elif opcao == '5':
        print("Obrigado por usar nossa calculadora!")
        break
    else :
        print('Opção invalida')
        
    