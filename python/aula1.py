print('MEDIA DA NOTA')

NotaP1 = float(input('Nota da atividade 1 foi: '))
NotaP2 = float(input('Nota da atividade 2 foi: '))
NotaP3 = float(input('Nota da PROVA foi: '))

final = (NotaP1 * 1.5 + NotaP2 * 1.5 + NotaP3 * 7) / 10

print('Nota final é:', final)

if final >= 7 :
    print('PARABENS VOCÊ FOI APROVADO ')
elif final >=5 :
    print('VOCE FOI PARA EXAME ')
else :
    print('VOCÊ FOI REPROVADO')

