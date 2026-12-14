# ReservaLab

Sistema de reserva de laboratórios do campus, desenvolvido na disciplina de
**Desenvolvimento de Sistemas I** 

- **Back-end:** Django + Django REST Framework (pasta `backend/`)
- **Front-end:** Next.js + Tailwind CSS (pasta `frontend/`)

## Funcionalidades

- Listagem de laboratórios (nome, bloco e capacidade)
- Agenda de cada laboratório, com filtro por data
- Criação de reservas pelo formulário, com mensagens de erro vindas da API
- Validações das reservas:
  - não permite reservar em data passada
  - a hora de fim deve ser posterior à hora de início
  - só permite reservas dentro do horário de funcionamento (07:30 às 22:30)
  - bloqueia reservas com horário sobreposto no mesmo laboratório
- Testes automatizados da API

---

## Pré-requisitos

- [Python 3.11+](https://www.python.org/downloads/)
- [Node.js 20+](https://nodejs.org/) (já vem com o `npm`)
- [Git](https://git-scm.com/)

---

## Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/PamelaMoura/reserva_lab.git
cd reserva_lab
```

### 2. Back-end (Django)

#### 2.1 Criar e ativar o ambiente virtual

```bash
python -m venv .venv
```

Ativar no **Windows**:

```bash
.venv\Scripts\activate
```

Ativar no **Linux/Mac**:

```bash
source .venv/bin/activate
```

Quando o ambiente estiver ativo, aparece `(.venv)` no início da linha do terminal.

#### 2.2 Instalar as dependências

```bash
cd backend
pip install -r requirements.txt
```

#### 2.3 Criar o banco de dados (migrations)

```bash
python manage.py migrate
```

#### 2.4 Carregar os laboratórios de exemplo (fixture)

```bash
python manage.py loaddata laboratorios
```

Saída esperada: `Installed X object(s) from 1 fixture(s)`.

#### 2.5 (Opcional) Criar um usuário administrador

```bash
python manage.py createsuperuser
```

O painel administrativo fica em `http://127.0.0.1:8000/admin/`.

#### 2.6 Rodar o servidor

```bash
python manage.py runserver
```

A API fica disponível em `http://127.0.0.1:8000/api/`.

> Deixe este terminal aberto. O front-end depende da API rodando.

### 3. Front-end (Next.js)

Abra **outro terminal** na raiz do projeto:

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:3000`.

O front-end usa por padrão a API em `http://127.0.0.1:8000/api`. Para usar outro
endereço, crie o arquivo `frontend/.env.local` com:

```
API_URL=http://127.0.0.1:8000/api
```

---

## Testes automatizados

Com o ambiente virtual ativo, dentro da pasta `backend`:

```bash
python manage.py test reservas
```

Os testes cobrem: criação de reserva, conflito de horário, reserva que engloba
outra, mesmo horário em outro laboratório, fim antes do início, data passada,
horário de funcionamento, edição sem conflito consigo mesma e filtro por laboratório.

---

## Endpoints da API

| Método | URL | Descrição |
|---|---|---|
| GET | `/api/laboratorios/` | Lista os laboratórios |
| GET | `/api/laboratorios/{id}/` | Detalha um laboratório |
| GET | `/api/reservas/` | Lista as reservas |
| GET | `/api/reservas/?laboratorio=1&data=2026-12-20` | Filtra por laboratório e/ou data |
| POST | `/api/reservas/` | Cria uma reserva |
| GET | `/api/reservas/{id}/` | Detalha uma reserva |
| PUT/PATCH | `/api/reservas/{id}/` | Edita uma reserva |
| DELETE | `/api/reservas/{id}/` | Exclui uma reserva |

### Exemplo: criar reserva

`POST /api/reservas/`

```json
{
  "laboratorio": 1,
  "responsavel": "Ana",
  "finalidade": "Aula de Programação",
  "data": "2026-12-20",
  "hora_inicio": "10:00",
  "hora_fim": "12:00"
}
```

Resposta `201 Created`:

```json
{
  "id": 1,
  "laboratorio": 1,
  "laboratorio_nome": "Lab 101 - Programação",
  "responsavel": "Gustavo",
  "finalidade": "Aula de Programação",
  "data": "2026-12-20",
  "hora_inicio": "10:00:00",
  "hora_fim": "12:00:00"
}
```

Resposta `400 Bad Request` (conflito de horário):

```json
{
  "non_field_errors": [
    "Conflito de horário: o laboratório já está reservado das 10:00 às 12:00 para Ana."
  ]
}
```

---

## Estrutura do projeto

```
reserva_lab/
├── README.md
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/                    
│   └── reservas/                  
│       ├── models.py
│       ├── serializers.py        
│       ├── views.py
│       ├── urls.py
│       ├── tests.py
│       ├── admin.py
│       ├── fixtures/              
│       └── migrations/
└── frontend/
    ├── app/
    │   ├── layout.js             
    │   ├── page.js                
    │   ├── loading.js / error.js / not-found.js
    │   ├── laboratorios/[id]/
    │   │   ├── page.js          
    │   │   └── editar/page.js     
    │   └── reservas/
    │       ├── actions.js         
    │       └── nova/page.js      
    ├── components/
    │   ├── ReservaForm.js
    │   └── BotaoExcluir.js
    └── lib/
        ├── api.js                 
        └── formatos.js           
```
