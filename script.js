// F1 Tire Strategy Simulator - JavaScript

class F1TireStrategySimulator {
    constructor() {
        this.model = null;
        this.lapTimeChartRef = null;
        this.tireWearChartRef = null;
        this.teams = {
            "Ferrari": {
                "top_speed_kph": 330,
                "acceleration_0_100": 2.6,
                "cornering_efficiency": 0.92,
                "braking_efficiency": 0.88,
                "downforce_level": 0.90
            },
            "Red Bull": {
                "top_speed_kph": 335,
                "acceleration_0_100": 2.5,
                "cornering_efficiency": 0.94,
                "braking_efficiency": 0.90,
                "downforce_level": 0.88
            },
            "Mercedes": {
                "top_speed_kph": 328,
                "acceleration_0_100": 2.6,
                "cornering_efficiency": 0.91,
                "braking_efficiency": 0.89,
                "downforce_level": 0.91
            },
            "McLaren": {
                "top_speed_kph": 330,
                "acceleration_0_100": 2.6,
                "cornering_efficiency": 0.90,
                "braking_efficiency": 0.88,
                "downforce_level": 0.89
            },
            "Aston Martin": {
                "top_speed_kph": 325,
                "acceleration_0_100": 2.7,
                "cornering_efficiency": 0.89,
                "braking_efficiency": 0.87,
                "downforce_level": 0.88
            }
        };

        this.trackSegments = [
            {"name": "Start-Finish", "length": 400, "type": "straight"},
            {"name": "Sainte Devote", "length": 150, "type": "corner", "angle": 80},
            {"name": "Beau Rivage", "length": 300, "type": "straight"},
            {"name": "Massenet", "length": 170, "type": "corner", "angle": 60},
            {"name": "Casino Square", "length": 180, "type": "corner", "angle": 90},
            {"name": "Mirabeau", "length": 170, "type": "corner", "angle": 70},
            {"name": "Grand Hotel Hairpin", "length": 60, "type": "corner", "angle": 160},
            {"name": "Portier", "length": 140, "type": "corner", "angle": 90},
            {"name": "Tunnel", "length": 500, "type": "straight"},
            {"name": "Chicane", "length": 160, "type": "corner", "angle": 110},
            {"name": "Tabac", "length": 160, "type": "corner", "angle": 70},
            {"name": "Swimming Pool - Entry", "length": 200, "type": "corner", "angle": 70},
            {"name": "Swimming Pool - Exit", "length": 200, "type": "corner", "angle": 70},
            {"name": "La Rascasse", "length": 160, "type": "corner", "angle": 100},
            {"name": "Anthony Noghes", "length": 150, "type": "corner", "angle": 90},
            {"name": "Final Straight", "length": 237, "type": "straight"}
        ];

        this.classNames = ['hard', 'intermediate', 'medium', 'soft', 'wet'];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeTabs();
        this.loadTeamPerformance();
        this.initializeTrackVisualization();
        this.loadModel();
        this.initializeChartModal();
    }

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Image upload
        const uploadArea = document.getElementById('uploadArea');
        const imageInput = document.getElementById('imageInput');

        uploadArea.addEventListener('click', () => imageInput.click());
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleImageUpload(files[0]);
            }
        });

        imageInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleImageUpload(e.target.files[0]);
            }
        });

        // Race simulation
        document.getElementById('simulateBtn').addEventListener('click', () => {
            this.runRaceSimulation();
        });
    }

    initializeTabs() {
        const tabs = document.querySelectorAll('.tab-content');
        const tabBtns = document.querySelectorAll('.tab-btn');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all tabs and buttons
                tabs.forEach(tab => tab.classList.remove('active'));
                tabBtns.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked tab and button
                const tabId = btn.dataset.tab;
                document.getElementById(tabId).classList.add('active');
                btn.classList.add('active');
            });
        });
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        document.getElementById(tabName).classList.add('active');
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    }

    async loadModel() {
        try {
            // For demo purposes, we'll simulate the model loading
            // In a real implementation, you would load the actual TensorFlow.js model
            console.log('Loading F1 Tire Strategy Model...');
            
            // Simulate model loading delay
            setTimeout(() => {
                console.log('Model loaded successfully!');
                this.model = 'loaded'; // Placeholder for actual model
            }, 2000);
        } catch (error) {
            console.error('Error loading model:', error);
        }
    }

    handleImageUpload(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.displayImagePreview(e.target.result);
            this.predictTireCondition(e.target.result);
        };
        reader.readAsDataURL(file);
    }

    displayImagePreview(imageSrc) {
        const preview = document.getElementById('imagePreview');
        const img = document.getElementById('previewImg');
        
        img.src = imageSrc;
        preview.style.display = 'block';
    }

    async predictTireCondition(imageSrc) {
        // Simulate prediction process
        const predictionResult = document.getElementById('predictionResult');
        predictionResult.style.display = 'block';

        // Show loading state
        const predictedTire = document.getElementById('predictedTire');
        const confidence = document.getElementById('confidence');
        const strategyList = document.getElementById('strategyList');

        predictedTire.textContent = 'Analyzing...';
        confidence.textContent = '0%';
        strategyList.innerHTML = '<li>Processing image...</li>';

        // Simulate prediction delay
        setTimeout(() => {
            // Simulate prediction results
            const tireTypes = ['Soft', 'Medium', 'Hard', 'Intermediate', 'Wet'];
            const randomTire = tireTypes[Math.floor(Math.random() * tireTypes.length)];
            const randomConfidence = Math.floor(Math.random() * 30) + 70; // 70-100%

            predictedTire.textContent = randomTire;
            confidence.textContent = `${randomConfidence}%`;

            // Update strategy recommendations based on predicted tire
            const strategies = this.getStrategyRecommendations(randomTire);
            strategyList.innerHTML = strategies.map(strategy => `<li>${strategy}</li>`).join('');
        }, 2000);
    }

    getStrategyRecommendations(tireType) {
        const strategies = {
            'Soft': [
                'Optimal for dry conditions',
                'Best grip but higher wear rate',
                'Consider 2-stop strategy',
                'Monitor tire degradation closely'
            ],
            'Medium': [
                'Balanced performance and durability',
                'Good for mixed conditions',
                'Suitable for 1 or 2-stop strategy',
                'Versatile tire choice'
            ],
            'Hard': [
                'Maximum durability',
                'Lower grip but longer stints',
                'Ideal for 1-stop strategy',
                'Good for hot track conditions'
            ],
            'Intermediate': [
                'Light rain conditions',
                'Better than wet tires on drying track',
                'Monitor track conditions closely',
                'Consider switching to slicks if track dries'
            ],
            'Wet': [
                'Heavy rain conditions',
                'Maximum wet weather grip',
                'Significant time penalty in dry',
                'Switch to slicks when track dries'
            ]
        };
        return strategies[tireType] || ['No specific recommendations available'];
    }

    runRaceSimulation() {
        const teamSelect = document.getElementById('teamSelect');
        const weatherSelect = document.getElementById('weatherSelect');
        const strategySelect = document.getElementById('strategySelect');
        
        const selectedTeam = teamSelect.value;
        const weather = weatherSelect.value;
        const strategy = strategySelect.value;

        // Show loading state
        const simulateBtn = document.getElementById('simulateBtn');
        const originalText = simulateBtn.textContent;
        simulateBtn.innerHTML = '<span class="loading"></span> Simulating...';
        simulateBtn.disabled = true;

        // Simulate race data generation
        setTimeout(() => {
            const raceData = this.generateRaceData(selectedTeam, weather, strategy);
            this.displaySimulationResults(raceData);
            
            // Reset button
            simulateBtn.textContent = originalText;
            simulateBtn.disabled = false;
        }, 3000);
    }

    generateRaceData(team, weather, strategy) {
        const laps = 78;
        const teamStats = this.teams[team];
        const raceData = [];
        
        let currentTire = 'Soft';
        let tireWear = 0;
        let totalTime = 0;
        let pitStops = 0;

        for (let lap = 1; lap <= laps; lap++) {
            // Generate weather conditions
            const rainIntensity = weather === 'rain' ? Math.random() * 100 : 0;
            const trackTemp = weather === 'rain' ? 18 + Math.random() * 10 : 25 + Math.random() * 20;
            
            // Calculate tire wear
            tireWear += Math.random() * 3 + 2;
            if (tireWear > 100) tireWear = 100;

            // Determine if pit stop needed
            const shouldPit = this.shouldPitStop(tireWear, rainIntensity, currentTire, strategy, lap);
            
            if (shouldPit) {
                currentTire = this.chooseNewTire(rainIntensity, trackTemp, strategy);
                tireWear = 0;
                pitStops++;
            }

            // Calculate lap time
            const lapTime = this.calculateLapTime(teamStats, currentTire, tireWear, rainIntensity, trackTemp);
            totalTime += lapTime;

            raceData.push({
                lap: lap,
                tire: currentTire,
                wear: tireWear,
                lapTime: lapTime,
                rain: rainIntensity,
                temp: trackTemp,
                pitStop: shouldPit
            });
        }

        return {
            team: team,
            weather: weather,
            strategy: strategy,
            totalTime: totalTime,
            pitStops: pitStops,
            averageLap: totalTime / laps,
            raceData: raceData
        };
    }

    shouldPitStop(wear, rain, currentTire, strategy, lap) {
        // Basic pit stop logic
        if (wear > 70) return true;
        if (rain > 60 && !['Wet', 'Intermediate'].includes(currentTire)) return true;
        if (rain < 30 && ['Wet', 'Intermediate'].includes(currentTire)) return true;
        
        // Strategy-based pit stops
        if (strategy === 'aggressive' && lap === 30) return true;
        if (strategy === 'conservative' && (lap === 25 || lap === 50)) return true;
        
        return false;
    }

    chooseNewTire(rain, temp, strategy) {
        if (rain > 80) return 'Wet';
        if (rain > 40) return 'Intermediate';
        if (temp > 40) return 'Hard';
        if (temp > 30) return 'Medium';
        return 'Soft';
    }

    calculateLapTime(teamStats, tire, wear, rain, temp) {
        let baseTime = 75; // Base lap time in seconds
        let penalty = 0;

        // Tire wear penalty
        const wearPenalties = {
            'Soft': 0.07,
            'Medium': 0.05,
            'Hard': 0.03,
            'Intermediate': 0.06,
            'Wet': 0.08
        };
        penalty += wear * (wearPenalties[tire] || 0.05);

        // Rain penalty
        if (rain > 60 && !['Wet', 'Intermediate'].includes(tire)) {
            penalty += 6; // Using dry tires in rain
        } else if (rain < 30 && ['Wet', 'Intermediate'].includes(tire)) {
            penalty += 4; // Using wet tires in dry
        }

        // Team performance factor
        const performanceFactor = (teamStats.cornering_efficiency + teamStats.downforce_level) / 2;
        baseTime *= (1.1 - performanceFactor * 0.1);

        return baseTime + penalty;
    }

    displaySimulationResults(raceData) {
        const resultsDiv = document.getElementById('simulationResults');
        resultsDiv.style.display = 'block';

        // Update race stats
        document.getElementById('totalTime').textContent = this.formatTime(raceData.totalTime);
        document.getElementById('pitStops').textContent = raceData.pitStops;
        document.getElementById('avgLap').textContent = this.formatTime(raceData.averageLap);

        // Create charts
        this.createLapTimeChart(raceData.raceData);
        this.createTireWearChart(raceData.raceData);
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = (seconds % 60).toFixed(3);
        return `${minutes}:${remainingSeconds.padStart(6, '0')}`;
    }

    createLapTimeChart(raceData) {
        const canvas = document.getElementById('lapTimeChart');
        const ctx = canvas.getContext('2d');

        if (this.lapTimeChartRef) {
            this.lapTimeChartRef.destroy();
        }

        this.lapTimeChartRef = new Chart(ctx, {
            type: 'line',
            data: {
                labels: raceData.map(d => d.lap),
                datasets: [{
                    label: 'Lap Time (seconds)',
                    data: raceData.map(d => d.lapTime),
                    borderColor: '#ff6b6b',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Lap Times Throughout Race',
                        color: '#ffffff'
                    },
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Lap Number',
                            color: '#ffffff'
                        },
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Time (seconds)',
                            color: '#ffffff'
                        },
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });

        // Click to expand
        canvas.closest('.chart-card').onclick = () => this.openChartModal('Lap Time', this.lapTimeChartRef);
    }

    createTireWearChart(raceData) {
        const canvas = document.getElementById('tireWearChart');
        const ctx = canvas.getContext('2d');

        if (this.tireWearChartRef) {
            this.tireWearChartRef.destroy();
        }

        this.tireWearChartRef = new Chart(ctx, {
            type: 'line',
            data: {
                labels: raceData.map(d => d.lap),
                datasets: [{
                    label: 'Tire Wear (%)',
                    data: raceData.map(d => d.wear),
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Tire Wear Throughout Race',
                        color: '#ffffff'
                    },
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Lap Number',
                            color: '#ffffff'
                        },
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Wear (%)',
                            color: '#ffffff'
                        },
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });

        // Click to expand
        canvas.closest('.chart-card').onclick = () => this.openChartModal('Tire Wear', this.tireWearChartRef);
    }

    initializeChartModal() {
        this.chartModal = document.getElementById('chartModal');
        this.chartModalClose = document.getElementById('chartModalClose');
        this.chartModalBackdrop = document.getElementById('chartModalBackdrop');
        this.chartModalTitle = document.getElementById('chartModalTitle');
        this.expandedChartCanvas = document.getElementById('expandedChart');
        this.expandedChartRef = null;

        const close = () => this.closeChartModal();
        this.chartModalClose.addEventListener('click', close);
        this.chartModalBackdrop.addEventListener('click', close);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.chartModal.classList.contains('hidden')) close();
        });
    }

    openChartModal(title, sourceChart) {
        // Prepare data and config from the source chart
        if (this.expandedChartRef) this.expandedChartRef.destroy();

        this.chartModalTitle.textContent = title;
        this.chartModal.classList.remove('hidden');
        this.chartModal.setAttribute('aria-hidden', 'false');

        // Wait for modal to be visible before creating chart
        setTimeout(() => {
            const ctx = this.expandedChartCanvas.getContext('2d');
            
            // Ensure canvas has proper dimensions
            const container = this.expandedChartCanvas.parentElement;
            this.expandedChartCanvas.style.width = '100%';
            this.expandedChartCanvas.style.height = '100%';
            
            // Get the original chart's data and options
            const originalData = sourceChart.data;
            const originalOptions = sourceChart.options;
            
            console.log('Creating expanded chart with data:', originalData);
            
            // Create a new configuration for the expanded chart
            const config = {
                type: sourceChart.config.type,
                data: {
                    labels: [...originalData.labels],
                    datasets: originalData.datasets.map(dataset => ({
                        ...dataset,
                        borderWidth: 3,
                        pointRadius: 2,
                        pointHoverRadius: 4
                    }))
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        title: {
                            display: true,
                            text: originalOptions.plugins?.title?.text || title,
                            color: '#ffffff',
                            font: {
                                size: 18
                            }
                        },
                        legend: {
                            display: true,
                            labels: {
                                color: '#ffffff',
                                font: {
                                    size: 14
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: originalOptions.scales?.x?.title?.text || 'Lap Number',
                                color: '#ffffff',
                                font: {
                                    size: 14
                                }
                            },
                            ticks: {
                                color: '#ffffff',
                                font: {
                                    size: 12
                                }
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            }
                        },
                        y: {
                            title: {
                                display: true,
                                text: originalOptions.scales?.y?.title?.text || 'Value',
                                color: '#ffffff',
                                font: {
                                    size: 14
                                }
                            },
                            ticks: {
                                color: '#ffffff',
                                font: {
                                    size: 12
                                }
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            }
                        }
                    }
                }
            };

            try {
                this.expandedChartRef = new Chart(ctx, config);
                console.log('Chart created successfully');
            } catch (error) {
                console.error('Error creating chart:', error);
            }
        }, 200);
    }

    closeChartModal() {
        if (this.expandedChartRef) {
            this.expandedChartRef.destroy();
            this.expandedChartRef = null;
        }
        this.chartModal.classList.add('hidden');
        this.chartModal.setAttribute('aria-hidden', 'true');
    }

    loadTeamPerformance() {
        const teamsGrid = document.getElementById('teamsGrid');
        teamsGrid.innerHTML = '';

        Object.entries(this.teams).forEach(([teamName, stats]) => {
            const teamCard = document.createElement('div');
            teamCard.className = 'team-card';
            teamCard.innerHTML = `
                <h3>${teamName}</h3>
                <div class="team-stats">
                    <div class="team-stat">
                        <span class="label">Top Speed:</span>
                        <span class="value">${stats.top_speed_kph} km/h</span>
                    </div>
                    <div class="team-stat">
                        <span class="label">Acceleration:</span>
                        <span class="value">${stats.acceleration_0_100}s</span>
                    </div>
                    <div class="team-stat">
                        <span class="label">Cornering:</span>
                        <span class="value">${(stats.cornering_efficiency * 100).toFixed(0)}%</span>
                    </div>
                    <div class="team-stat">
                        <span class="label">Braking:</span>
                        <span class="value">${(stats.braking_efficiency * 100).toFixed(0)}%</span>
                    </div>
                    <div class="team-stat">
                        <span class="label">Downforce:</span>
                        <span class="value">${(stats.downforce_level * 100).toFixed(0)}%</span>
                    </div>
                </div>
            `;
            teamsGrid.appendChild(teamCard);
        });

        this.createPerformanceChart();
    }

    createPerformanceChart() {
        const ctx = document.getElementById('performanceChart').getContext('2d');
        
        const teams = Object.keys(this.teams);
        const performanceData = teams.map(team => {
            const stats = this.teams[team];
            return (stats.cornering_efficiency + stats.braking_efficiency + stats.downforce_level) / 3 * 100;
        });

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: teams,
                datasets: [{
                    label: 'Overall Performance (%)',
                    data: performanceData,
                    backgroundColor: [
                        '#e74c3c',
                        '#3498db',
                        '#f39c12',
                        '#9b59b6',
                        '#1abc9c'
                    ],
                    borderColor: '#ffffff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Team Performance Comparison',
                        color: '#ffffff'
                    },
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Performance Score (%)',
                            color: '#ffffff'
                        },
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }

    initializeTrackVisualization() {
        const sectionsList = document.getElementById('sectionsList');
        
        this.trackSegments.forEach((segment, index) => {
            const sectionItem = document.createElement('div');
            sectionItem.className = 'section-item';
            sectionItem.innerHTML = `
                <strong>${segment.name}</strong><br>
                <small>${segment.length}m - ${segment.type}</small>
            `;
            
            sectionItem.addEventListener('click', () => {
                this.highlightTrackSegment(index);
            });
            
            sectionsList.appendChild(sectionItem);
        });
    }

    highlightTrackSegment(segmentIndex) {
        // Remove active class from all sections
        document.querySelectorAll('.section-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to clicked section
        document.querySelectorAll('.section-item')[segmentIndex].classList.add('active');
        
        // Here you could add visual highlighting on the track image
        console.log(`Highlighted segment: ${this.trackSegments[segmentIndex].name}`);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new F1TireStrategySimulator();
});
