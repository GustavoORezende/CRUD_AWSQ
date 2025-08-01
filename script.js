// 🐾 Sistema de Coleção de Animais - Aprendendo CRUD
// Array para armazenar nossos animais (simula um banco de dados)
let animals = [];
let nextId = 1;

// Elementos do DOM
const animalForm = document.getElementById('animalForm');
const animalsList = document.getElementById('animalsList');
const statusMessage = document.getElementById('statusMessage');

// 🎯 Função para mostrar mensagens para as crianças
function showMessage(message, type = 'success') {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type} show`;
    
    // Remove a mensagem após 3 segundos
    setTimeout(() => {
        statusMessage.classList.remove('show');
    }, 3000);
}

// 📝 CREATE - Adicionar novo animal (método POST)
function createAnimal(name, type, age) {
    console.log('🚀 Executando CREATE (POST) - Adicionando novo animal');
    
    const newAnimal = {
        id: nextId++,
        name: name,
        type: type,
        age: age,
        createdAt: new Date().toLocaleDateString('pt-BR')
    };
    
    // Simula uma requisição POST para o servidor
    animals.push(newAnimal);
    
    showMessage(`🎉 Animal ${name} foi adicionado com sucesso!`, 'success');
    console.log('✅ CREATE concluído:', newAnimal);
    
    // Atualiza a lista na tela
    readAnimals();
}

// 👀 READ - Mostrar todos os animais (método GET)
function readAnimals() {
    console.log('🚀 Executando READ (GET) - Buscando todos os animais');
    
    // Simula uma requisição GET para o servidor
    if (animals.length === 0) {
        animalsList.innerHTML = `
            <div class="empty-state">
                <h3>🤔 Nenhum animal encontrado</h3>
                <p>Que tal adicionar seu primeiro animal?</p>
            </div>
        `;
        return;
    }
    
    // Cria o HTML para cada animal
    animalsList.innerHTML = animals.map(animal => `
        <div class="animal-item" data-id="${animal.id}">
            <div class="animal-info">
                <span class="animal-emoji">${animal.type}</span>
                <div class="animal-details">
                    <h3>${animal.name}</h3>
                    <p>Idade: ${animal.age} anos | Adicionado em: ${animal.createdAt}</p>
                </div>
            </div>
            <div class="animal-actions">
                <button class="btn-edit" onclick="editAnimal(${animal.id})">
                    ✏️ Editar (UPDATE)
                </button>
                <button class="btn-delete" onclick="deleteAnimal(${animal.id})">
                    🗑️ Remover (DELETE)
                </button>
            </div>
        </div>
    `).join('');
    
    console.log('✅ READ concluído. Animais encontrados:', animals.length);
}

// ✏️ UPDATE - Editar informações do animal (método PUT)
function editAnimal(id) {
    console.log('🚀 Executando UPDATE (PUT) - Editando animal ID:', id);
    
    const animal = animals.find(a => a.id === id);
    if (!animal) {
        showMessage('❌ Animal não encontrado!', 'error');
        return;
    }
    
    // Pede as novas informações para a criança
    const newName = prompt(`🐾 Novo nome para ${animal.name}:`, animal.name);
    if (newName === null) return; // Cancelou
    
    const newAge = prompt(`🎂 Nova idade para ${newName}:`, animal.age);
    if (newAge === null) return; // Cancelou
    
    // Simula uma requisição PUT para o servidor
    animal.name = newName || animal.name;
    animal.age = parseInt(newAge) || animal.age;
    
    showMessage(`🎉 ${animal.name} foi atualizado com sucesso!`, 'success');
    console.log('✅ UPDATE concluído:', animal);
    
    // Atualiza a lista na tela
    readAnimals();
}

// 🗑️ DELETE - Remover animal (método DELETE)
function deleteAnimal(id) {
    console.log('🚀 Executando DELETE - Removendo animal ID:', id);
    
    const animal = animals.find(a => a.id === id);
    if (!animal) {
        showMessage('❌ Animal não encontrado!', 'error');
        return;
    }
    
    // Confirma se realmente quer remover
    const confirmDelete = confirm(`😢 Tem certeza que quer remover ${animal.name}?`);
    if (!confirmDelete) return;
    
    // Simula uma requisição DELETE para o servidor
    animals = animals.filter(a => a.id !== id);
    
    showMessage(`👋 ${animal.name} foi removido da coleção!`, 'success');
    console.log('✅ DELETE concluído. Animal removido:', animal.name);
    
    // Atualiza a lista na tela
    readAnimals();
}

// 🎪 Event Listener para o formulário
animalForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o envio normal do formulário
    
    // Pega os valores dos campos
    const name = document.getElementById('animalName').value.trim();
    const type = document.getElementById('animalType').value;
    const age = parseInt(document.getElementById('animalAge').value);
    
    // Validações simples
    if (!name || !type || !age) {
        showMessage('❌ Por favor, preencha todos os campos!', 'error');
        return;
    }
    
    if (age < 1 || age > 50) {
        showMessage('❌ A idade deve estar entre 1 e 50 anos!', 'error');
        return;
    }
    
    // Chama a função CREATE
    createAnimal(name, type, age);
    
    // Limpa o formulário
    animalForm.reset();
});

// 🚀 Inicializa a aplicação
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 Aplicação iniciada! Aprendendo CRUD com animais!');
    
    // Adiciona alguns animais de exemplo
    createAnimal('Rex', '🐶', 3);
    createAnimal('Mimi', '🐱', 2);
    createAnimal('Piu-Piu', '🐦', 1);
    
    showMessage('🎉 Bem-vindo! Alguns animais já estão na sua coleção!', 'success');
});

// 🎓 Função educativa para explicar os métodos HTTP
function explainHTTPMethod(method) {
    const explanations = {
        'POST': 'POST é usado para CRIAR coisas novas! Como adicionar um novo animal à coleção.',
        'GET': 'GET é usado para BUSCAR e VER informações! Como mostrar todos os animais.',
        'PUT': 'PUT é usado para ATUALIZAR informações existentes! Como mudar o nome de um animal.',
        'DELETE': 'DELETE é usado para REMOVER coisas! Como tirar um animal da coleção.'
    };
    
    alert(`🎓 ${explanations[method]}`);
}

// Adiciona explicações interativas nos cards CRUD
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const method = this.querySelector('.http-method').textContent;
            explainHTTPMethod(method);
        });
    });
});