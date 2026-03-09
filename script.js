document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Effect for Navbar
    const navbar = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Flight Search Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const returnDateField = document.getElementById('return-date-group');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');

            // Hide/Show return date based on selection
            if (btn.dataset.searchType === 'one-way') {
                returnDateField.style.display = 'none';
            } else {
                returnDateField.style.display = 'flex';
            }
        });
    });

    // 3. Dropdown Toggle (Simple implementation)
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger');
        const menu = dropdown.querySelector('.dropdown-menu');

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        });
    });

    // Close dropdowns on outside click
    document.addEventListener('click', () => {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.style.display = 'none';
        });
    });

    // 4. Chatbot Logic
    const chatbotBtn = document.getElementById('chatbot-btn');
    const chatbotPanel = document.getElementById('chatbot-panel');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotInput = document.getElementById('chatbot-input-field');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotMessages = document.getElementById('chatbot-messages');

    // Personas and Config
    const BOT_NAME = "Bulut Assistant";

    // Toggle Panel
    chatbotBtn.addEventListener('click', () => {
        chatbotPanel.style.display = chatbotPanel.style.display === 'flex' ? 'none' : 'flex';
        chatbotInput.focus();
    });

    chatbotClose.addEventListener('click', () => {
        chatbotPanel.style.display = 'none';
    });

    // Send Message Function
    const sendMessage = () => {
        const rawText = chatbotInput.value.trim();
        if (!rawText) return;

        // Add user message
        addMessage(rawText, 'user');
        chatbotInput.value = '';

        // Bot thinking delay
        setTimeout(() => {
            const response = getBotResponse(rawText.toLowerCase());
            addMessage(response, 'assistant');
        }, 600);
    };

    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    const addMessage = (text, sender) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    };

    const getBotResponse = (input) => {
        // 1. SALUDOS
        const greetings = ['hola', 'hello', 'hi', 'buenas', 'buenos días', 'buenos dias', 'buenas tardes', 'buenas noches'];
        if (greetings.some(g => input === g || input.startsWith(g + ' '))) {
            return "Hola 👋 Bienvenido a Bulut Airlines. Estoy aquí para ayudarte con tu viaje. Puedes preguntarme sobre reservas, equipaje, check-in o viajar con mascotas.";
        }

        // 3. RECONOCIMIENTO DE SINÓNIMOS & INTENCIONES

        // MASCOTAS
        const petKeywords = ['mascota', 'perro', 'gato', 'animal', 'pet', 'animales', 'perros', 'gatos', 'mascotas en cabina', 'mascota en bodega', 'viajar con mascotas'];
        if (petKeywords.some(k => input.includes(k))) {
            return "Bulut Airlines permite transportar mascotas en cabina o en bodega dependiendo de su peso y tamaño. Los requisitos generales incluyen: transportador aprobado, certificado veterinario vigente, documentación sanitaria y cumplir con las normas del país de destino. ¿Deseas más detalles sobre alguna de estas modalidades?";
        }

        // EQUIPAJE
        const baggageKeywords = ['equipaje', 'maleta', 'maletas', 'baggage', 'luggage', 'mochila', 'bolso'];
        if (baggageKeywords.some(k => input.includes(k))) {
            return "Nuestra política de equipaje depende de tu tarifa. Generalmente incluimos un artículo personal y una maleta de mano de hasta 10kg. Para equipaje de bodega, puedes consultar o adicionar maletas desde la sección 'Tu reserva'.";
        }

        // CHECK-IN
        const checkinKeywords = ['checkin', 'check-in', 'registro', 'registrar vuelo', 'registrar', 'pases de abordar'];
        if (checkinKeywords.some(k => input.includes(k))) {
            return "Puedes realizar tu Check-in online desde 24 horas antes de tu vuelo. Solo necesitas tu código de reserva y el apellido del pasajero principal.";
        }

        // RESERVAS
        const reservationKeywords = ['reservar', 'comprar vuelo', 'comprar ticket', 'booking', 'ticket', 'tiquete', 'vuelo', 'vuelos', 'precio', 'tarifa'];
        if (reservationKeywords.some(k => input.includes(k))) {
            return "Puedes buscar y reservar tu próximo vuelo directamente desde nuestro buscador en la página principal. Ofrecemos tarifas flexibles que se adaptan a tus necesidades.";
        }

        // ESTADO DE VUELO
        if (input.includes('estado') || input.includes('horario') || input.includes('itinerario')) {
            return "Para consultar el estado de tu vuelo en tiempo real, por favor ingresa el número de vuelo o la ruta en nuestra sección de 'Información de vuelo'.";
        }

        // CAMBIOS O CANCELACIONES
        if (input.includes('cambio') || input.includes('cancelar') || input.includes('reembolso') || input.includes('modificar')) {
            return "Los cambios o cancelaciones están sujetos a las condiciones de la tarifa comprada. Puedes gestionar estas solicitudes en la sección 'Tu reserva' con tu código de confirmación.";
        }

        // 5. DESPEDIDA
        const farewells = ['gracias', 'adiós', 'adios', 'chao', 'bye', 'thank you', 'thanks'];
        if (farewells.some(f => input.includes(f))) {
            return "Gracias por contactar con Bulut Airlines ✈️. ¡Que tengas un excelente viaje!";
        }

        // 6. FALLBACK INTELIGENTE
        return "No estoy seguro de haber entendido tu solicitud. Puedo ayudarte con reservas, equipaje, check-in o viajar con mascotas. ¿Sobre qué tema necesitas información?";
    };
});
