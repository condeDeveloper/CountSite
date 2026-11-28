import requests

URL = 'http://localhost:11434/api/chat'
MODELO = 'llama3.2'
historico = []

def pergunta(texto):
    historico.append({'role': 'user', 'content': texto})
    r = requests.post(URL, json={'model': MODELO, 'messages': historico, 'stream': False})
    resposta = r.json()['message']['content']
    historico.append({'role': 'assistant', 'content': resposta})
    return resposta

print('Chat de IA no seu PC. Digite sair pra fechar.')
while True:
    texto = input('Você: ').strip()
    if texto.lower() == 'sair':
        break
    if not texto:
        continue
    print('IA:', pergunta(texto))
    print(f'({len(historico)} mensagens na memória)')
