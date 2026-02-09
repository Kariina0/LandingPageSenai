# 🎓 EducaTech Academy - Landing Page

Landing Page profissional e funcional para a EducaTech Academy, uma empresa de educação tecnológica focada em democratizar o acesso a cursos de programação e tecnologia.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 Sobre o Projeto

Este projeto foi desenvolvido com foco em qualidade de código, experiência do usuário (UX) e organização de repositório, preparado para futuras implementações de CI/CD, monitoramento e containers.

### ✨ Funcionalidades

- **🌓 Dark Mode**: Alternância entre tema claro e escuro com preferência salva no localStorage
- **📱 Design Responsivo**: Layout adaptável para desktop, tablet e mobile
- **🎯 Smooth Scroll**: Navegação suave entre seções
- **❓ FAQ Acordeão**: Seção de perguntas frequentes com respostas expansíveis
- **✅ Validação de Formulário**: Validação em tempo real com feedback visual
- **💬 Botão WhatsApp**: Botão flutuante para contato direto via WhatsApp
- **🔔 Toast Notifications**: Notificações personalizadas para feedback de ações
- **🎨 Animações**: Transições suaves e animações ao scroll

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilização moderna com CSS Variables, Grid e Flexbox
- **JavaScript (Vanilla)**: Funcionalidades interativas sem dependências externas

## 📁 Estrutura do Projeto

```
Atividade Landing Page/
│
├── index.html          # Estrutura HTML da página
├── style.css           # Estilos e tema (light/dark)
├── script.js           # Interatividade e validações
├── escolaIcon.webp     # Logo da empresa
├── .gitignore          # Arquivos ignorados pelo Git
└── README.md           # Documentação do projeto
```

## 🚀 Como Rodar o Projeto Localmente

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Editor de código (recomendado: VS Code)
- Git instalado

### Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/Kariina0/LandingPageSenai.git
   ```

2. **Navegue até o diretório**
   ```bash
   cd "Atividade Landing Page"
   ```

3. **Abra o arquivo index.html**
   - Opção 1: Clique duas vezes no arquivo `index.html`
   - Opção 2: Use a extensão Live Server do VS Code
   - Opção 3: Use um servidor local:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # PHP
     php -S localhost:8000
     ```

4. **Acesse no navegador**
   ```
   http://localhost:8000
   ```

## 📦 Estrutura de Branches e Workflow Git

Este projeto segue boas práticas de versionamento com Git:

### Estratégia de Branches

- **`main`**: Branch principal com código estável e em produção
- **`develop`**: Branch de desenvolvimento para integração
- **`feat/*`**: Branches para novas funcionalidades
  - Exemplo: `feat/dark-mode`, `feat/faq-section`
- **`fix/*`**: Branches para correções de bugs
  - Exemplo: `fix/form-validation`
- **`docs/*`**: Branches para documentação
  - Exemplo: `docs/readme-update`

### Workflow Recomendado

1. **Criar uma nova branch a partir da `develop`**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feat/nome-da-feature
   ```

2. **Fazer commits atômicos e descritivos**
   ```bash
   git add .
   git commit -m "feat: adiciona dark mode toggle"
   ```

3. **Enviar para o repositório remoto**
   ```bash
   git push origin feat/nome-da-feature
   ```

4. **Criar Pull Request**
   - Abra um PR da sua branch para `develop`
   - Adicione descrição detalhada das mudanças
   - Aguarde revisão e aprovação

5. **Merge para main (após testes)**
   ```bash
   git checkout main
   git merge develop
   git push origin main
   ```

### Padrão de Commits

Seguimos o padrão de [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Documentação
- `style:` Formatação (não afeta o código)
- `refactor:` Refatoração de código
- `test:` Adição de testes
- `chore:` Tarefas de manutenção

**Exemplos:**
```bash
git commit -m "feat: adiciona seção FAQ com acordeão"
git commit -m "fix: corrige validação de email no formulário"
git commit -m "docs: atualiza README com instruções de instalação"
```

## 🎨 Personalização

### Alterar Cores do Tema

Edite as variáveis CSS no arquivo [style.css](style.css):

```css
:root {
  --primary-color: #0a4db8;      /* Cor principal */
  --secondary-color: #0d6efd;    /* Cor secundária */
  --bg-color: #f2f4f8;           /* Cor de fundo */
  /* ... */
}
```

### Alterar Número do WhatsApp

No arquivo [index.html](index.html), procure por:

```html
<a href="https://wa.me/5511999999999?text=Olá! ...">
```

Substitua `5511999999999` pelo seu número (com código do país e DDD).

## 🔮 Próximas Implementações

- [ ] CI/CD com GitHub Actions
- [ ] Containerização com Docker
- [ ] Backend para processamento de formulários
- [ ] Monitoramento com Google Analytics
- [ ] Testes automatizados com Jest
- [ ] Otimização de performance (Lighthouse)
- [ ] SEO avançado com meta tags dinâmicas

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feat/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push para a branch (`git push origin feat/AmazingFeature`)
5. Abra um Pull Request

## 📧 Contato

- **Email**: contato@educatechacademy.com
- **LinkedIn**: [EducaTech Academy](https://linkedin.com/company/educatech)
- **Instagram**: [@educatechacademy](https://instagram.com/educatechacademy)

## 🌟 Agradecimentos

Projeto desenvolvido com 💙 pela equipe EducaTech Academy para a disciplina de DevOps.

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!

