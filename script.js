// Configuration de l'application
const CONFIG = {
    vehicles: [
        {
            id: 'vehicule_1',
            name: 'Camion Hybride 20t',
            type: 'hybrid',
            capacity: 15,
            co2PerKm: 0.25,
            costPerKm: 0.70,
            status: 'available',
            description: 'Camion 20t hybride'
        },
        {
            id: 'vehicule_2', 
            name: 'Fourgon Électrique',
            type: 'electric',
            capacity: 4,
            co2PerKm: 0.005,
            costPerKm: 0.12,
            autonomy: 300,
            status: 'available',
            description: 'Fourgon électrique'
        },
        {
            id: 'vehicule_3',
            name: 'Avion Court-Courrier',
            type: 'air',
            capacity: 5,
            co2PerKm: 0.25,
            costPerKm: 8.50,
            status: 'available',
            description: 'Avion court-courrier'
        }
    ],
    stats: {
        co2Saved: 1247,
        distanceOptimized: 8456,
        aiRecommendations: 156,
        aiAccuracy: 98.2,
        co2Reduction: 67,
        costSavings: 42,
        timeSavings: 35
    }
};

// État de l'application
let appState = {
    currentTab: 'dashboard',
    deliveries: [],
    currentDelivery: null
};

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    loadDashboardData();
    updateVehiclesList();
    updateFleetView();
    updateRecentDeliveries();
    showNotification('Application Waze Écolo IA chargée avec succès!', 'success');
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = item.getAttribute('data-tab');
            showTab(tab);
        });
    });

    // Actions rapides
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = btn.getAttribute('data-tab');
            if (tab) showTab(tab);
        });
    });

    // Boutons de formulaire
    document.getElementById('start-delivery-btn')?.addEventListener('click', startDelivery);
    document.getElementById('analyze-route-btn')?.addEventListener('click', analyzeRoute);
    document.getElementById('run-analysis-btn')?.addEventListener('click', runAnalysis);
    document.getElementById('init-map-btn')?.addEventListener('click', initMap);

    // Entrées clavier
    document.getElementById('departure')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') startDelivery();
    });
    
    document.getElementById('destination')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') startDelivery();
    });
}

function showTab(tabName) {
    // Mettre à jour la navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`)?.classList.add('active');

    // Afficher le contenu
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName)?.classList.add('active');

    appState.currentTab = tabName;
}

// Fonctions principales
async function startDelivery() {
    const departure = document.getElementById('departure')?.value || 'Paris, France';
    const destination = document.getElementById('destination')?.value || 'Lyon, France';
    const volume = parseInt(document.getElementById('volume')?.value) || 10;
    const driver = document.getElementById('driver')?.value || 'Chauffeur IA';
    const priority = document.querySelector('input[name="priority"]:checked')?.value || 'balanced';

    if (!departure || !destination) {
        showNotification('Veuillez remplir tous les champs obligatoires', 'error');
        return;
    }

    showLoading('Analyse IA en cours...');

    // Simulation d'analyse IA
    setTimeout(() => {
        hideLoading();
        const analysis = simulateIAAnalysis(departure, destination, volume, priority);
        showResultsModal(analysis);
    }, 2000);
}

function simulateIAAnalysis(departure, destination, volume, priority) {
    const distance = Math.random() * 800 + 200;
    
    return {
        departure,
        destination,
        distance: Math.round(distance),
        volume,
        options: [
            {
                type: 'optimal',
                vehicle: 'Camion Hybride 20t',
                time: Math.round(distance / 65 * 60),
                co2: Math.round(distance * 0.25),
                cost: Math.round(distance * 0.70 + distance * 0.05),
                description: 'Solution équilibrée recommandée par IA'
            },
            {
                type: 'fast',
                vehicle: 'Avion Court-Courrier',
                time: Math.round(distance / 800 * 60 + 120),
                co2: Math.round(distance * 0.25),
                cost: Math.round(distance * 8.50 + 500),
                description: 'Le plus rapide - Idéal pour urgences'
            },
            {
                type: 'eco',
                vehicle: 'Fourgon Électrique',
                time: Math.round(distance / 60 * 60),
                co2: Math.round(distance * 0.005),
                cost: Math.round(distance * 0.12 + (distance > 300 ? 50 : 0)),
                description: 'Le plus écologique - Impact CO₂ minimal'
            }
        ],
        priority
    };
}

function showResultsModal(analysis) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    modal.innerHTML = `
        <div class="modal-content" style="background: white; border-radius: 1rem; padding: 2rem; max-width: 800px; width: 90%; max-height: 90vh; overflow-y: auto;">
            <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #e5e7eb;">
                <h3 style="margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-robot"></i> Résultats de l'analyse IA
                </h3>
                <button class="modal-close" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #6b7280;">&times;</button>
            </div>
            <div class="modal-body">
                <div class="analysis-summary">
                    <div class="route-info" style="background: #f8fafc; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1.5rem;">
                        <h4 style="margin: 0 0 0.5rem 0;">📊 Analyse d'itinéraire</h4>
                        <p style="margin: 0.25rem 0;"><strong>${analysis.departure}</strong> → <strong>${analysis.destination}</strong></p>
                        <p style="margin: 0.25rem 0;">Distance: <strong>${analysis.distance} km</strong> | Volume: <strong>${analysis.volume} m³</strong></p>
                    </div>
                    
                    <div class="options-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                        ${analysis.options.map(option => `
                            <div class="option-card" style="background: white; border: 2px solid #e5e7eb; border-radius: 0.75rem; padding: 1.5rem; transition: all 0.3s ease;">
                                <div class="option-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                                    <h5 style="margin: 0;">${getOptionTitle(option.type)}</h5>
                                    <span class="option-badge" style="background: #10b981; color: white; padding: 0.25rem 0.5rem; border-radius: 1rem; font-size: 0.75rem; font-weight: 600;">
                                        ${getOptionBadge(option.type)}
                                    </span>
                                </div>
                                <div class="option-details" style="margin-bottom: 1rem;">
                                    <p style="margin: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-truck"></i> ${option.vehicle}</p>
                                    <p style="margin: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-clock"></i> ${option.time} min</p>
                                    <p style="margin: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-leaf"></i> ${option.co2} kg CO₂</p>
                                    <p style="margin: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-euro-sign"></i> ${option.cost} €</p>
                                </div>
                                <p class="option-description" style="color: #6b7280; font-size: 0.875rem; margin-bottom: 1rem;">${option.description}</p>
                                <button class="btn btn-primary btn-sm select-option" data-type="${option.type}" data-distance="${analysis.distance}" data-volume="${analysis.volume}" style="padding: 0.5rem 1rem; background: #10b981; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-family: inherit;">
                                    Choisir cette option
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Fermeture de la modal
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.remove();
    });
    
    // Sélection d'option
    modal.querySelectorAll('.select-option').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');
            const distance = parseInt(btn.getAttribute('data-distance'));
            const volume = parseInt(btn.getAttribute('data-volume'));
            selectOption(type, distance, volume);
            modal.remove();
        });
    });
    
    document.body.appendChild(modal);
}

function selectOption(optionType, distance, volume) {
    showLoading('Démarrage de la livraison...');
    
    setTimeout(() => {
        hideLoading();
        
        const delivery = {
            id: Date.now(),
            departure: document.getElementById('departure')?.value || 'Paris, France',
            destination: document.getElementById('destination')?.value || 'Lyon, France',
            distance,
            volume,
            option: optionType,
            status: 'in_progress',
            startTime: new Date(),
            progress: 0
        };
        
        appState.currentDelivery = delivery;
        appState.deliveries.unshift(delivery);
        
        showNotification('Livraison démarrée avec succès!', 'success');
        showTab('realtime');
        startRealTimeTracking(delivery);
        updateRecentDeliveries();
    }, 1500);
}

function startRealTimeTracking(delivery) {
    let progress = 0;
    const interval = setInterval(() => {
        if (progress >= 100) {
            clearInterval(interval);
            delivery.status = 'completed';
            delivery.endTime = new Date();
            showNotification('Livraison terminée!', 'success');
            updateRecentDeliveries();
            return;
        }
        
        progress += Math.random() * 5;
        delivery.progress = Math.min(progress, 100);
        updateRealTimeDisplay(delivery);
    }, 2000);
}

function updateRealTimeDisplay(delivery) {
    const element = document.getElementById('active-delivery');
    if (!element) return;

    const progress = delivery.progress;
    
    element.innerHTML = `
        <div class="delivery-active">
            <div class="delivery-route" style="margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span class="from" style="font-weight: 600;">${delivery.departure}</span>
                    <span class="to" style="font-weight: 600;">${delivery.destination}</span>
                </div>
                <div class="progress-bar" style="background: #e5e7eb; border-radius: 1rem; height: 8px; overflow: hidden;">
                    <div class="progress-fill" style="background: #10b981; height: 100%; width: ${progress}%; transition: width 0.3s ease;"></div>
                </div>
            </div>
            <div class="delivery-stats" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                <div class="delivery-stat" style="text-align: center;">
                    <span style="display: block; font-size: 0.875rem; color: #6b7280;">Progression</span>
                    <strong style="font-size: 1.25rem;">${Math.round(progress)}%</strong>
                </div>
                <div class="delivery-stat" style="text-align: center;">
                    <span style="display: block; font-size: 0.875rem; color: #6b7280;">Distance parcourue</span>
                    <strong style="font-size: 1.25rem;">${Math.round(delivery.distance * progress / 100)} km</strong>
                </div>
                <div class="delivery-stat" style="text-align: center;">
                    <span style="display: block; font-size: 0.875rem; color: #6b7280;">Temps écoulé</span>
                    <strong style="font-size: 1.25rem;">${Math.round((new Date() - delivery.startTime) / 60000)} min</strong>
                </div>
                <div class="delivery-stat" style="text-align: center;">
                    <span style="display: block; font-size: 0.875rem; color: #6b7280;">CO₂ économisé</span>
                    <strong style="font-size: 1.25rem;">${Math.round(delivery.distance * 0.2 * progress / 100)} kg</strong>
                </div>
            </div>
        </div>
    `;
    
    // Mettre à jour les stats temps réel
    updateElementText('rt-distance', Math.round(delivery.distance * progress / 100) + ' km');
    updateElementText('rt-time', Math.round((new Date() - delivery.startTime) / 60000) + ' min');
    updateElementText('rt-co2', Math.round(delivery.distance * 0.2 * progress / 100) + ' kg');
    updateElementText('rt-progress', Math.round(progress) + '%');
}

function analyzeRoute() {
    showTab('analysis');
}

function runAnalysis() {
    const departure = document.getElementById('analysis-departure')?.value || 'Paris, France';
    const destination = document.getElementById('analysis-destination')?.value || 'Lyon, France';
    const volume = parseInt(document.getElementById('analysis-volume')?.value) || 10;

    if (!departure || !destination) {
        showNotification('Veuillez spécifier le départ et la destination', 'error');
        return;
    }

    showLoading('Analyse IA avancée...');

    setTimeout(() => {
        hideLoading();
        const analysis = simulateDetailedAnalysis(departure, destination, volume);
        displayAnalysisResults(analysis);
    }, 3000);
}

function simulateDetailedAnalysis(departure, destination, volume) {
    const distance = Math.random() * 1500 + 100;
    
    return {
        departure,
        destination,
        distance: Math.round(distance),
        volume,
        recommendations: [
            {
                type: 'electric',
                score: 0.92,
                vehicles: ['Fourgon Électrique', 'Camion Électrique 40t'],
                advantages: ['Émissions CO₂ minimales', 'Coûts d\'exploitation réduits', 'Silencieux'],
                considerations: ['Autonomie limitée', 'Temps de recharge']
            },
            {
                type: 'hybrid',
                score: 0.85,
                vehicles: ['Camion Hybride 20t', 'Fourgon Hybride'],
                advantages: ['Bon compromis écologie/performance', 'Autonomie étendue', 'Polyvalent'],
                considerations: ['Coût d\'acquisition plus élevé', 'Entretien complexe']
            },
            {
                type: 'air',
                score: distance > 800 ? 0.78 : 0.45,
                vehicles: ['Avion Court-Courrier', 'Avion Long-Courrier'],
                advantages: ['Extrêmement rapide', 'Idéal longues distances', 'Fiable'],
                considerations: ['Coût élevé', 'Émissions importantes', 'Restrictions volume']
            }
        ],
        insights: [
            distance < 300 ? 'Court trajet - Véhicule électrique recommandé' :
            distance < 600 ? 'Distance moyenne - Solution hybride optimale' :
            'Long trajet - Envisager transport aérien'
        ]
    };
}

function displayAnalysisResults(analysis) {
    const container = document.getElementById('analysis-results');
    if (!container) return;
    
    container.innerHTML = `
        <div class="analysis-header" style="margin-bottom: 2rem;">
            <h3 style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">🧠 Analyse IA détaillée</h3>
            <div class="route-summary" style="background: #f8fafc; padding: 1rem; border-radius: 0.5rem;">
                <p style="margin: 0.5rem 0;"><strong>${analysis.departure}</strong> → <strong>${analysis.destination}</strong></p>
                <p style="margin: 0.5rem 0;">Distance: <strong>${analysis.distance} km</strong> | Volume: <strong>${analysis.volume} m³</strong></p>
            </div>
        </div>
        
        <div class="recommendations-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
            ${analysis.recommendations.map(rec => `
                <div class="recommendation-card" style="background: white; border: 1px solid #e5e7eb; border-radius: 0.75rem; padding: 1.5rem;">
                    <div class="rec-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h4 style="margin: 0; display: flex; align-items: center; gap: 0.5rem;">${getVehicleTypeTitle(rec.type)}</h4>
                        <div class="rec-score">
                            <span class="score-value" style="font-weight: 600; color: #10b981;">${Math.round(rec.score * 100)}%</span>
                            <div class="score-bar" style="background: #e5e7eb; border-radius: 1rem; height: 4px; width: 60px; overflow: hidden;">
                                <div class="score-fill" style="background: #10b981; height: 100%; width: ${rec.score * 100}%;"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="rec-vehicles" style="margin-bottom: 1rem;">
                        <strong style="display: block; margin-bottom: 0.5rem;">Véhicules compatibles:</strong>
                        <div class="vehicle-tags" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                            ${rec.vehicles.map(v => `<span style="background: #f3f4f6; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.875rem;">${v}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="rec-advantages" style="margin-bottom: 1rem;">
                        <strong style="display: block; margin-bottom: 0.5rem;">Avantages:</strong>
                        <ul style="margin: 0; padding-left: 1.25rem; color: #6b7280;">
                            ${rec.advantages.map(adv => `<li>${adv}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="rec-considerations">
                        <strong style="display: block; margin-bottom: 0.5rem;">Considérations:</strong>
                        <ul style="margin: 0; padding-left: 1.25rem; color: #6b7280;">
                            ${rec.considerations.map(cons => `<li>${cons}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="insights-section" style="background: #f0f9ff; padding: 1.5rem; border-radius: 0.75rem; border-left: 4px solid #06b6d4;">
            <h4 style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">💡 Insights IA</h4>
            <div class="insights-list" style="display: flex; flex-direction: column; gap: 0.5rem;">
                ${analysis.insights.map(insight => `
                    <div class="insight-item" style="display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-lightbulb" style="color: #06b6d4;"></i>
                        <span>${insight}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="analysis-actions" style="margin-top: 2rem; text-align: center;">
            <button class="btn btn-primary" onclick="showTab('new-delivery')" style="padding: 0.75rem 1.5rem; background: #10b981; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-family: inherit;">
                <i class="fas fa-rocket"></i>
                Démarrer une livraison
            </button>
        </div>
    `;
}

function initMap() {
    const container = document.getElementById('map-container');
    if (container) {
        container.innerHTML = `
            <div class="map-simulation" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <div class="map-overlay" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; color: white;">
                    <i class="fas fa-map-marked-alt" style="font-size: 4rem; margin-bottom: 1rem; opacity: 0.8;"></i>
                    <h3 style="margin-bottom: 0.5rem; font-size: 1.5rem;">Carte temps réel active</h3>
                    <p style="margin-bottom: 2rem; opacity: 0.8;">Surveillance des livraisons en cours</p>
                    <div class="map-legend" style="display: inline-flex; flex-direction: column; gap: 0.5rem; background: rgba(255, 255, 255, 0.1); padding: 1rem; border-radius: 0.5rem; backdrop-filter: blur(10px);">
                        <div class="legend-item" style="display: flex; align-items: center; gap: 0.5rem;">
                            <span class="legend-color electric" style="width: 12px; height: 12px; background: #10b981; border-radius: 50%;"></span>
                            Véhicules électriques
                        </div>
                        <div class="legend-item" style="display: flex; align-items: center; gap: 0.5rem;">
                            <span class="legend-color hybrid" style="width: 12px; height: 12px; background: #06b6d4; border-radius: 50%;"></span>
                            Véhicules hybrides
                        </div>
                        <div class="legend-item" style="display: flex; align-items: center; gap: 0.5rem;">
                            <span class="legend-color air" style="width: 12px; height: 12px; background: #3b82f6; border-radius: 50%;"></span>
                            Transport aérien
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// Fonctions utilitaires
function updateVehiclesList() {
    const container = document.getElementById('vehicles-list');
    if (!container) return;

    container.innerHTML = CONFIG.vehicles.map(vehicle => `
        <div class="vehicle-item" style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: white; border-radius: 0.5rem; border: 1px solid #e5e7eb; transition: all 0.3s ease;">
            <div class="vehicle-icon-small" style="width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.875rem; background: ${getVehicleColor(vehicle.type)}; color: white;">
                <i class="${getVehicleIcon(vehicle.type)}"></i>
            </div>
            <div class="vehicle-info" style="flex: 1;">
                <strong style="font-size: 0.875rem; color: #1f2937; display: block;">${vehicle.name}</strong>
                <span style="font-size: 0.75rem; color: #6b7280;">${vehicle.description}</span>
            </div>
            <div class="vehicle-status" style="width: 8px; height: 8px; border-radius: 50%; background: ${getStatusColor(vehicle.status)};"></div>
        </div>
    `).join('');
}

function updateFleetView() {
    const container = document.getElementById('vehicles-grid');
    if (!container) return;

    container.innerHTML = CONFIG.vehicles.map(vehicle => `
        <div class="vehicle-card" style="background: white; border-radius: 1rem; padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); transition: transform 0.3s ease; border: 1px solid #e5e7eb;">
            <div class="vehicle-header" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                <div class="vehicle-icon" style="width: 50px; height: 50px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; background: ${getVehicleColor(vehicle.type)}; color: white;">
                    <i class="${getVehicleIcon(vehicle.type)}"></i>
                </div>
                <div>
                    <h4 style="margin: 0 0 0.25rem 0;">${vehicle.name}</h4>
                    <p class="vehicle-desc" style="margin: 0; color: #6b7280; font-size: 0.875rem;">${vehicle.description}</p>
                </div>
            </div>
            
            <div class="vehicle-specs" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem;">
                <div class="spec">
                    <span class="spec-label" style="font-size: 0.8rem; color: #6b7280;">Capacité</span>
                    <span class="spec-value" style="font-weight: 600; color: #1f2937;">${vehicle.capacity} m³</span>
                </div>
                <div class="spec">
                    <span class="spec-label" style="font-size: 0.8rem; color: #6b7280;">CO₂/km</span>
                    <span class="spec-value" style="font-weight: 600; color: #1f2937;">${vehicle.co2PerKm} kg</span>
                </div>
                <div class="spec">
                    <span class="spec-label" style="font-size: 0.8rem; color: #6b7280;">Coût/km</span>
                    <span class="spec-value" style="font-weight: 600; color: #1f2937;">${vehicle.costPerKm} €</span>
                </div>
                <div class="spec">
                    <span class="spec-label" style="font-size: 0.8rem; color: #6b7280;">Statut</span>
                    <span class="spec-value" style="font-weight: 600; color: ${getStatusColor(vehicle.status)};">${getStatusText(vehicle.status)}</span>
                </div>
            </div>
            
            ${vehicle.autonomy ? `
                <div class="vehicle-autonomy" style="display: flex; align-items: center; gap: 0.5rem; margin-top: 1rem; padding: 0.75rem; background: rgba(16, 185, 129, 0.1); border-radius: 0.5rem; color: #10b981; font-size: 0.875rem;">
                    <i class="fas fa-bolt"></i>
                    Autonomie: ${vehicle.autonomy} km
                </div>
            ` : ''}
        </div>
    `).join('');
}

function updateRecentDeliveries() {
    const container = document.getElementById('recent-deliveries');
    if (!container) return;

    const recent = appState.deliveries.slice(0, 5);
    
    if (recent.length === 0) {
        container.innerHTML = `
            <div class="placeholder" style="text-align: center; padding: 2rem; color: #6b7280;">
                <i class="fas fa-history" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>Aucune livraison récente</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = recent.map(delivery => `
        <div class="activity-item" style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: white; border-radius: 0.75rem; border: 1px solid #e5e7eb; transition: all 0.3s ease;">
            <div class="activity-icon" style="width: 40px; height: 40px; border-radius: 50%; background: #10b981; color: white; display: flex; align-items: center; justify-content: center;">
                <i class="fas fa-shipping-fast"></i>
            </div>
            <div class="activity-content" style="flex: 1;">
                <div class="activity-route" style="font-weight: 600; color: #1f2937; margin-bottom: 0.25rem;">
                    ${delivery.departure} → ${delivery.destination}
                </div>
                <div class="activity-details" style="display: flex; gap: 0.5rem; font-size: 0.875rem; color: #6b7280;">
                    <span>${delivery.distance} km</span>
                    <span>•</span>
                    <span>${delivery.volume} m³</span>
                    <span>•</span>
                    <span style="color: ${getDeliveryStatusColor(delivery.status)};">${getDeliveryStatusText(delivery.status)}</span>
                </div>
            </div>
            <div class="activity-time" style="font-size: 0.875rem; color: #6b7280;">
                ${formatTime(delivery.startTime)}
            </div>
        </div>
    `).join('');
}

function loadDashboardData() {
    updateElementText('co2-saved', formatNumber(CONFIG.stats.co2Saved) + ' kg CO₂');
    updateElementText('distance-optimized', formatNumber(CONFIG.stats.distanceOptimized) + ' km');
    updateElementText('ai-recommendations', formatNumber(CONFIG.stats.aiRecommendations));
    
    updateElementText('ai-accuracy', CONFIG.stats.aiAccuracy + '%');
    updateElementText('co2-reduction', '-' + CONFIG.stats.co2Reduction + '%');
    updateElementText('cost-savings', '-' + CONFIG.stats.costSavings + '%');
    updateElementText('time-savings', '-' + CONFIG.stats.timeSavings + '%');

    // Stats de la flotte
    const electricCount = CONFIG.vehicles.filter(v => v.type === 'electric').length;
    const hybridCount = CONFIG.vehicles.filter(v => v.type === 'hybrid').length;
    const dieselCount = CONFIG.vehicles.filter(v => v.type === 'diesel').length;
    const airCount = CONFIG.vehicles.filter(v => v.type === 'air').length;
    
    updateElementText('electric-vehicles', electricCount);
    updateElementText('hybrid-vehicles', hybridCount);
    updateElementText('diesel-vehicles', dieselCount);
    updateElementText('air-vehicles', airCount);
    updateElementText('total-vehicles', CONFIG.vehicles.length);
}

// Utilitaires d'interface
function showLoading(message = 'Chargement...') {
    const loading = document.getElementById('loading');
    const messageEl = document.getElementById('loading-message');
    if (loading && messageEl) {
        messageEl.textContent = message;
        loading.style.display = 'flex';
    }
}

function hideLoading() {
    const loading = document.getElementById('loading');
    if (loading) {
        loading.style.display = 'none';
    }
}

function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

function updateElementText(id, text) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = text;
    }
}

// Fonctions utilitaires
function getVehicleIcon(type) {
    const icons = {
        electric: 'fa-bolt',
        hybrid: 'fa-car-battery',
        diesel: 'fa-gas-pump',
        air: 'fa-plane'
    };
    return icons[type] || 'fa-truck';
}

function getVehicleColor(type) {
    const colors = {
        electric: '#10b981',
        hybrid: '#06b6d4',
        diesel: '#f59e0b',
        air: '#3b82f6'
    };
    return colors[type] || '#6b7280';
}

function getStatusColor(status) {
    const colors = {
        available: '#10b981',
        maintenance: '#f59e0b',
        in_use: '#06b6d4',
        unavailable: '#ef4444'
    };
    return colors[status] || '#6b7280';
}

function getDeliveryStatusColor(status) {
    const colors = {
        in_progress: '#06b6d4',
        completed: '#10b981',
        cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
}

function getStatusText(status) {
    const texts = {
        available: 'Disponible',
        maintenance: 'Maintenance',
        in_use: 'En cours',
        unavailable: 'Indisponible'
    };
    return texts[status] || status;
}

function getDeliveryStatusText(status) {
    const texts = {
        in_progress: 'En cours',
        completed: 'Terminée',
        cancelled: 'Annulée'
    };
    return texts[status] || status;
}

function getOptionTitle(type) {
    const titles = {
        optimal: '🏆 Optimum IA',
        fast: '⚡ Plus Rapide',
        eco: '🌿 Plus Écologique',
        economic: '💰 Plus Économique'
    };
    return titles[type] || type;
}

function getOptionBadge(type) {
    const badges = {
        optimal: 'Recommandé',
        fast: 'Rapide',
        eco: 'Écolo',
        economic: 'Économique'
    };
    return badges[type] || type;
}

function getVehicleTypeTitle(type) {
    const titles = {
        electric: '⚡ Électrique',
        hybrid: '🔋 Hybride',
        air: '✈️ Aérien',
        diesel: '⛽ Diesel'
    };
    return titles[type] || type;
}

function formatTime(date) {
    return new Date(date).toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Export pour Vercel
export { initializeApp };