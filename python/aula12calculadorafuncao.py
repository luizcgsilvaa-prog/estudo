def somar(a,b):
    return a + b

def subtrair(a,b):
    return a - b

def dividir(a,b):
    if b == 0 :
        print('Numero invalido')
    return a / b

def multiplicar(a,b):
    return a * b

while True:
    print("\n===== CALCULADORA =====")
    print("1 - Somar")
    print("2 - Subtrair")
    print("3 - Multiplicar")
    print("4 - Dividir")
    print("5 - Sair")

    digitar = input("Digite : ")
    n1 = float(input("Digite o primeiro número: "))
    n2 = float(input("Digite o segundo número: "))


    if digitar =='1':
        print('Calculo de Soma: ')
        print('Resultado : ',somar(n1,n2))

    elif digitar =='2':
        print('Calculo de Subitração: ')
        print('Resultado : ',subtrair(n1,n2))
    
    elif digitar =='3':
        print('Calculo de Multiplicar')
        print('Resultado : ',multiplicar(n1,n2))

    elif digitar =='4':
        print('Calculo de Divisão: ')
        print('Resultado : ',dividir(n1,n2))   

    elif digitar =='5':
        print('Obrigado por usar nossa calculadora!')
        break
    else:
        print('Opção INVALIDA DIGITE DE 1 A 5')
        break