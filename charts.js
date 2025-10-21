/* ============================================
   FitPro Manager - Charts Module
   Chart.js Implementation for Progress Tracking
   ============================================ */

   class ChartsManager {
    constructor() {
        this.charts = {};
        this.initCharts();
    }

    initCharts() {
        // Initialize empty charts
        this.createWeightChart();
        this.createWaistChart();
        this.createBicepsChart();
        this.createWorkoutsChart();
    }

    // Chart.js default configuration
    getChartDefaults() {
        const isDarkMode = document.body.classList.contains('dark-mode');
        
        return {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
                    titleColor: isDarkMode ? '#f1f5f9' : '#111827',
                    bodyColor: isDarkMode ? '#cbd5e1' : '#6b7280',
                    borderColor: isDarkMode ? '#334155' : '#e5e7eb',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        title: function(context) {
                            return context[0].label || '';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false,
                        color: isDarkMode ? '#334155' : '#e5e7eb'
                    },
                    ticks: {
                        color: isDarkMode ? '#cbd5e1' : '#6b7280',
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    grid: {
                        color: isDarkMode ? '#334155' : '#e5e7eb',
                        borderDash: [5, 5]
                    },
                    ticks: {
                        color: isDarkMode ? '#cbd5e1' : '#6b7280',
                        font: {
                            size: 11
                        }
                    }
                }
            }
        };
    }

    // Weight Chart
    createWeightChart() {
        const ctx = document.getElementById('weightChart');
        if (!ctx) return;

        const isDarkMode = document.body.classList.contains('dark-mode');
        
        this.charts.weight = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Peso (kg)',
                    data: [],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }, {
                    label: 'Obiettivo',
                    data: [],
                    borderColor: '#10b981',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [10, 5],
                    pointRadius: 0,
                    fill: false
                }]
            },
            options: {
                ...this.getChartDefaults(),
                plugins: {
                    ...this.getChartDefaults().plugins,
                    tooltip: {
                        ...this.getChartDefaults().plugins.tooltip,
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y.toFixed(1)} kg`;
                            }
                        }
                    }
                },
                scales: {
                    ...this.getChartDefaults().scales,
                    y: {
                        ...this.getChartDefaults().scales.y,
                        suggestedMin: 78,
                        suggestedMax: 88
                    }
                }
            }
        });
    }

    // Waist Chart
    createWaistChart() {
        const ctx = document.getElementById('waistChart');
        if (!ctx) return;

        this.charts.waist = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Addome (cm)',
                    data: [],
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: '#f59e0b',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                ...this.getChartDefaults(),
                plugins: {
                    ...this.getChartDefaults().plugins,
                    tooltip: {
                        ...this.getChartDefaults().plugins.tooltip,
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y.toFixed(1)} cm`;
                            }
                        }
                    }
                }
            }
        });
    }

    // Biceps Chart
    createBicepsChart() {
        const ctx = document.getElementById('bicepsChart');
        if (!ctx) return;

        this.charts.biceps = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Bicipiti (cm)',
                    data: [],
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: '#8b5cf6',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                ...this.getChartDefaults(),
                plugins: {
                    ...this.getChartDefaults().plugins,
                    tooltip: {
                        ...this.getChartDefaults().plugins.tooltip,
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y.toFixed(1)} cm`;
                            }
                        }
                    }
                }
            }
        });
    }

    // Workouts Chart
    createWorkoutsChart() {
        const ctx = document.getElementById('workoutsChart');
        if (!ctx) return;

        const months = this.getLast6Months();
        
        this.charts.workouts = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [{
                    label: 'Allenamenti',
                    data: new Array(6).fill(0),
                    backgroundColor: '#10b981',
                    borderColor: '#059669',
                    borderWidth: 2,
                    borderRadius: 8,
                    barThickness: 40
                }]
            },
            options: {
                ...this.getChartDefaults(),
                plugins: {
                    ...this.getChartDefaults().plugins,
                    tooltip: {
                        ...this.getChartDefaults().plugins.tooltip,
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y} allenamenti`;
                            }
                        }
                    }
                },
                scales: {
                    ...this.getChartDefaults().scales,
                    y: {
                        ...this.getChartDefaults().scales.y,
                        beginAtZero: true,
                        ticks: {
                            ...this.getChartDefaults().scales.y.ticks,
                            stepSize: 2
                        }
                    }
                }
            }
        });
    }

    // Update Weight Chart
    updateWeightChart(measurements) {
        if (!this.charts.weight) return;

        const sortedMeasurements = measurements.sort((a, b) => 
            new Date(a.date) - new Date(b.date)
        );

        const labels = sortedMeasurements.map(m => this.formatDate(m.date));
        const weights = sortedMeasurements.map(m => m.weight);
        const goalLine = new Array(weights.length).fill(80);

        this.charts.weight.data.labels = labels;
        this.charts.weight.data.datasets[0].data = weights;
        this.charts.weight.data.datasets[1].data = goalLine;
        this.charts.weight.update();
    }

    // Update Waist Chart
    updateWaistChart(measurements) {
        if (!this.charts.waist) return;

        const sortedMeasurements = measurements
            .filter(m => m.waist)
            .sort((a, b) => new Date(a.date) - new Date(b.date));

        const labels = sortedMeasurements.map(m => this.formatDate(m.date));
        const waists = sortedMeasurements.map(m => m.waist);

        this.charts.waist.data.labels = labels;
        this.charts.waist.data.datasets[0].data = waists;
        this.charts.waist.update();
    }

    // Update Biceps Chart
    updateBicepsChart(measurements) {
        if (!this.charts.biceps) return;

        const sortedMeasurements = measurements
            .filter(m => m.biceps)
            .sort((a, b) => new Date(a.date) - new Date(b.date));

        const labels = sortedMeasurements.map(m => this.formatDate(m.date));
        const biceps = sortedMeasurements.map(m => m.biceps);

        this.charts.biceps.data.labels = labels;
        this.charts.biceps.data.datasets[0].data = biceps;
        this.charts.biceps.update();
    }

    // Update Workouts Chart
    updateWorkoutsChart(workouts) {
        if (!this.charts.workouts) return;

        const months = this.getLast6Months();
        const workoutCounts = this.countWorkoutsByMonth(workouts);

        this.charts.workouts.data.datasets[0].data = workoutCounts;
        this.charts.workouts.update();
    }

    // Helper: Get last 6 months
    getLast6Months() {
        const months = [];
        const monthNames = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 
                           'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
        
        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            months.push(monthNames[d.getMonth()]);
        }
        
        return months;
    }

    // Helper: Count workouts by month
    countWorkoutsByMonth(workouts) {
        const counts = new Array(6).fill(0);
        const now = new Date();

        workouts.forEach(workout => {
            const workoutDate = new Date(workout.date);
            const monthsDiff = (now.getFullYear() - workoutDate.getFullYear()) * 12 +
                             (now.getMonth() - workoutDate.getMonth());
            
            if (monthsDiff >= 0 && monthsDiff < 6) {
                counts[5 - monthsDiff]++;
            }
        });

        return counts;
    }

    // Helper: Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        return `${day}/${month}`;
    }

    // Update all charts (useful when theme changes)
    updateAllCharts(data) {
        if (data.measurements) {
            this.updateWeightChart(data.measurements);
            this.updateWaistChart(data.measurements);
            this.updateBicepsChart(data.measurements);
        }
        if (data.workouts) {
            this.updateWorkoutsChart(data.workouts);
        }
    }

    // Reinitialize charts (for theme changes)
    reinitializeCharts(data) {
        // Destroy existing charts
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        
        // Recreate charts
        this.charts = {};
        this.initCharts();
        
        // Update with data
        if (data) {
            this.updateAllCharts(data);
        }
    }

    // Destroy all charts
    destroy() {
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        this.charts = {};
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChartsManager;
}