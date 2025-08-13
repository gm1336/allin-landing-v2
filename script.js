class SlotMachine {
    constructor() {
        // Updated word list
        this.words = [
            'ALL', 'IN', 'SOON', 'RUG', 'FREE', 'ZONE', 'MOON', 'PUMP', 'DUMP', 'APE',
            'DEGEN', 'LFG', 'WIN', 'JACKPOT', 'AIR', 'DROP', 'BURN', 'WHALE', 'SOL',
            'PEPE', 'MEME', 'FOMO', 'HODL', 'YEET', 'GIGA'
        ];
        
        this.maxParticles = 20;
        this.isTabVisible = true;
        this.isMobile = window.innerWidth <= 768;
        this.hasInteracted = false;
        this.soundEnabled = localStorage.getItem('allin_sound') !== 'off';
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        this.maxParticles = 20;
        this.isTabVisible = true;
        this.isMobile = window.innerWidth <= 768;
        this.hasInteracted = false;
        this.soundEnabled = localStorage.getItem('allin_sound') !== 'off';
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        this.reels = [
            document.getElementById('reel1'),
            document.getElementById('reel2'),
            document.getElementById('reel3')
        ];
        
        this.lever = document.getElementById('lever');
        this.slotMachine = document.getElementById('slotMachine');
        this.jackpotFlash = document.getElementById('jackpotFlash');
        this.soundToggle = document.getElementById('soundToggle');
        
        // Audio elements
        this.bgMusic = document.getElementById('bgMusic');
        this.spinSound = document.getElementById('spinSound');
        this.jackpotSound = document.getElementById('jackpotSound');
        this.soundToggle = document.getElementById('soundToggle');
        
        // Audio elements
        this.bgMusic = document.getElementById('bgMusic');
        this.spinSound = document.getElementById('spinSound');
        this.jackpotSound = document.getElementById('jackpotSound');
        
        this.isSpinning = false;
        this.currentResults = ['ALL', 'IN', 'SOON'];
        
        this.specialCombos = [
            ['ALL', 'IN', 'JACKPOT']
        ];
        
        this.init();
        this.initAudio();
        this.initAudio();
    }
    
    init() {
        this.updateReelDisplay();
        this.lever.addEventListener('click', () => this.spin());
        this.lever.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.spin();
            }
        });
        
        // Add touch support for mobile
        this.lever.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.spin();
        });
        
        // Sound toggle
        this.soundToggle.addEventListener('click', () => this.toggleSound());
        
        // Track tab visibility for performance
        document.addEventListener('visibilitychange', () => {
            this.isTabVisible = !document.hidden;
            this.updateAnimations();
            this.updateAudioPlayback();
        });
        
        // First interaction handler
        document.addEventListener('click', () => this.handleFirstInteraction(), { once: true });
        document.addEventListener('touchstart', () => this.handleFirstInteraction(), { once: true });
        this.lever.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.spin();
            }
        });
        
        // Add touch support for mobile
        this.lever.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.spin();
        });
        
        // Sound toggle
        this.soundToggle.addEventListener('click', () => this.toggleSound());
        
        // Track tab visibility for performance
        document.addEventListener('visibilitychange', () => {
            this.isTabVisible = !document.hidden;
            this.updateAnimations();
            this.updateAudioPlayback();
        });
        
        // First interaction handler
        document.addEventListener('click', () => this.handleFirstInteraction(), { once: true });
        document.addEventListener('touchstart', () => this.handleFirstInteraction(), { once: true });
        
        // Initialize with subtle glow animation
        setInterval(() => {
            if (!this.isSpinning) {
                this.slotMachine.classList.add('glow-pulse');
                setTimeout(() => {
                    this.slotMachine.classList.remove('glow-pulse');
                }, 1000);
            }
        }, 5000);
        
        // Update sound toggle UI
        this.updateSoundToggleUI();
    }
    
    initAudio() {
        // Set initial volumes based on device and preferences
        const volumeMultiplier = this.isMobile ? 0.6 : 1.0;
        const motionMultiplier = this.prefersReducedMotion ? 0.5 : 1.0;
        
        this.bgMusic.volume = 0.15 * volumeMultiplier * motionMultiplier;
        this.spinSound.volume = 0.5 * volumeMultiplier * motionMultiplier;
        this.jackpotSound.volume = 0.8 * volumeMultiplier * motionMultiplier;
        
        // Don't autoplay if reduced motion is preferred
        if (this.prefersReducedMotion) {
            this.bgMusic.muted = true;
        }
    }
    
    handleFirstInteraction() {
        if (this.hasInteracted) return;
        this.hasInteracted = true;
        
        // Decode audio for better performance
        [this.bgMusic, this.spinSound, this.jackpotSound].forEach(audio => {
            if (audio.readyState >= 2) { // HAVE_CURRENT_DATA
                audio.load();
            }
        });
        
        // Start background music if sound is enabled and motion is not reduced
        if (this.soundEnabled && !this.prefersReducedMotion) {
            this.bgMusic.muted = false;
            this.bgMusic.play().catch(() => {
                // Autoplay failed, that's okay
            });
        }
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        localStorage.setItem('allin_sound', this.soundEnabled ? 'on' : 'off');
        
        if (this.soundEnabled && this.hasInteracted && !this.prefersReducedMotion) {
            this.bgMusic.muted = false;
            this.bgMusic.play().catch(() => {});
        } else {
            this.bgMusic.muted = true;
            this.bgMusic.pause();
        }
        
        this.updateSoundToggleUI();
    }
    
    updateSoundToggleUI() {
        const soundWaves = this.soundToggle.querySelector('.sound-waves');
        const soundMute = this.soundToggle.querySelector('.sound-mute');
        
        if (this.soundEnabled) {
            this.soundToggle.classList.remove('muted');
            soundWaves.style.display = 'block';
            soundMute.style.display = 'none';
            this.soundToggle.setAttribute('aria-label', 'Mute sound');
        } else {
            this.soundToggle.classList.add('muted');
            soundWaves.style.display = 'none';
            soundMute.style.display = 'block';
            this.soundToggle.setAttribute('aria-label', 'Unmute sound');
        }
    }
    
    updateAudioPlayback() {
        if (this.isTabVisible && this.soundEnabled && this.hasInteracted && !this.prefersReducedMotion) {
            if (this.bgMusic.paused) {
                this.bgMusic.play().catch(() => {});
            }
        } else {
            this.bgMusic.pause();
        }
    }
    
    updateAnimations() {
        const scanlines = document.querySelector('.scanlines');
        const particles = document.querySelectorAll('.floating-particle');
        
        if (this.isTabVisible) {
            scanlines.style.animationPlayState = 'running';
            particles.forEach(particle => {
                particle.style.animationPlayState = 'running';
            });
        } else {
            scanlines.style.animationPlayState = 'paused';
            particles.forEach(particle => {
                particle.style.animationPlayState = 'paused';
            });
        }
        
        // Update sound toggle UI
        this.updateSoundToggleUI();
    }
    
    initAudio() {
        // Set initial volumes based on device and preferences
        const volumeMultiplier = this.isMobile ? 0.6 : 1.0;
        const motionMultiplier = this.prefersReducedMotion ? 0.5 : 1.0;
        
        this.bgMusic.volume = 0.15 * volumeMultiplier * motionMultiplier;
        this.spinSound.volume = 0.5 * volumeMultiplier * motionMultiplier;
        this.jackpotSound.volume = 0.8 * volumeMultiplier * motionMultiplier;
        
        // Don't autoplay if reduced motion is preferred
        if (this.prefersReducedMotion) {
            this.bgMusic.muted = true;
        }
    }
    
    handleFirstInteraction() {
        if (this.hasInteracted) return;
        this.hasInteracted = true;
        
        // Decode audio for better performance
        [this.bgMusic, this.spinSound, this.jackpotSound].forEach(audio => {
            if (audio.readyState >= 2) { // HAVE_CURRENT_DATA
                audio.load();
            }
        });
        
        // Start background music if sound is enabled and motion is not reduced
        if (this.soundEnabled && !this.prefersReducedMotion) {
            this.bgMusic.muted = false;
            this.bgMusic.play().catch(() => {
                // Autoplay failed, that's okay
            });
        }
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        localStorage.setItem('allin_sound', this.soundEnabled ? 'on' : 'off');
        
        if (this.soundEnabled && this.hasInteracted && !this.prefersReducedMotion) {
            this.bgMusic.muted = false;
            this.bgMusic.play().catch(() => {});
        } else {
            this.bgMusic.muted = true;
            this.bgMusic.pause();
        }
        
        this.updateSoundToggleUI();
    }
    
    updateSoundToggleUI() {
        const soundWaves = this.soundToggle.querySelector('.sound-waves');
        const soundMute = this.soundToggle.querySelector('.sound-mute');
        
        if (this.soundEnabled) {
            this.soundToggle.classList.remove('muted');
            soundWaves.style.display = 'block';
            soundMute.style.display = 'none';
            this.soundToggle.setAttribute('aria-label', 'Mute sound');
        } else {
            this.soundToggle.classList.add('muted');
            soundWaves.style.display = 'none';
            soundMute.style.display = 'block';
            this.soundToggle.setAttribute('aria-label', 'Unmute sound');
        }
    }
    
    updateAudioPlayback() {
        if (this.isTabVisible && this.soundEnabled && this.hasInteracted && !this.prefersReducedMotion) {
            if (this.bgMusic.paused) {
                this.bgMusic.play().catch(() => {});
            }
        } else {
            this.bgMusic.pause();
        }
    }
    
    updateAnimations() {
        const scanlines = document.querySelector('.scanlines');
        const particles = document.querySelectorAll('.floating-particle');
        
        if (this.isTabVisible) {
            scanlines.style.animationPlayState = 'running';
            particles.forEach(particle => {
                particle.style.animationPlayState = 'running';
            });
        } else {
            scanlines.style.animationPlayState = 'paused';
            particles.forEach(particle => {
                particle.style.animationPlayState = 'paused';
            });
        }
    }
    
    updateReelDisplay() {
        this.reels.forEach((reel, index) => {
            const content = reel.querySelector('.reel-content');
            content.textContent = this.currentResults[index];
        });
    }
    
    spin() {
        if (this.isSpinning) return;
        
        this.isSpinning = true;
        this.lever.classList.add('pulled');
        
        // Play spin sound
        this.playSound(this.spinSound);
        
        // Play spin sound
        this.playSound(this.spinSound);
        
        // Add visual feedback
        this.addVisualFeedback();
        this.addShakeEffect();
        
        // Start spinning animation
        this.reels.forEach(reel => {
            reel.classList.add('spinning');
        });
        
        // Generate random results
        const newResults = this.getRandomResults();
        
        // Stop reels one by one with delays
        setTimeout(() => this.stopReel(0, newResults[0]), 1000);
        setTimeout(() => this.stopReel(1, newResults[1]), 1500);
        setTimeout(() => this.stopReel(2, newResults[2]), 2000);
        
        // Check for special combinations
        setTimeout(() => {
            this.checkSpecialCombo(newResults);
            this.isSpinning = false;
            this.lever.classList.remove('pulled');
        }, 2500);
        
        this.currentResults = newResults;
    }
    
    playSound(audioElement) {
        if (!this.soundEnabled || !this.hasInteracted) return;
        
        audioElement.currentTime = 0;
        audioElement.play().catch(() => {
            // Play failed, that's okay
        });
    }
    
    playSound(audioElement) {
        if (!this.soundEnabled || !this.hasInteracted) return;
        
        audioElement.currentTime = 0;
        audioElement.play().catch(() => {
            // Play failed, that's okay
        });
    }
    
    getRandomResults() {
        // Create a shuffled copy of all words
        const shuffledWords = [...this.words].sort(() => Math.random() - 0.5);
        const results = [];
        
        // Take first 3 words from shuffled array to ensure no duplicates
        for (let i = 0; i < 3; i++) {
            results.push(shuffledWords[i]);
        }
        return results;
    }
    
    stopReel(index, word) {
        const reel = this.reels[index];
        const content = reel.querySelector('.reel-content');
        
        reel.classList.remove('spinning');
        content.textContent = word;
        
        // Add smooth stop effect
        reel.style.transform = 'scale(1.1)';
        reel.style.transition = 'transform 0.2s ease-out';
        setTimeout(() => {
            reel.style.transform = 'scale(1)';
        }, 200);
    }
    
    checkSpecialCombo(results) {
        const isJackpot = results[0] === 'ALL' && results[1] === 'IN' && results[2] === 'JACKPOT';
        if (isJackpot) {
            this.triggerJackpot();
        }
    }
    
    triggerJackpot() {
        // Play jackpot sound
        this.playSound(this.jackpotSound);
        
        // Create sweep effect
        const sweep = document.createElement('div');
        sweep.className = 'jackpot-sweep';
        document.body.appendChild(sweep);
        
        setTimeout(() => {
            document.body.removeChild(sweep);
        }, 1000);
        
        // Add animated glow border to reels container
        const reelsContainer = document.querySelector('.reels-container');
        reelsContainer.classList.add('jackpot-glow');
        
        setTimeout(() => {
            reelsContainer.classList.remove('jackpot-glow');
        }, 2000);
        
        // Play jackpot sound
        this.playSound(this.jackpotSound);
        
        // Create sweep effect
        const sweep2 = document.createElement('div');
        sweep2.className = 'jackpot-sweep';
        document.body.appendChild(sweep2);
        
        setTimeout(() => {
            document.body.removeChild(sweep2);
        }, 1000);
        
        // Add animated glow border to reels container
        const reelsContainer2 = document.querySelector('.reels-container');
        reelsContainer2.classList.add('jackpot-glow');
        
        setTimeout(() => {
            reelsContainer2.classList.remove('jackpot-glow');
        }, 2000);
        
        // Create confetti burst
        this.createConfetti();
        
        this.jackpotFlash.classList.add('active');
        
        // Add extra glow to slot machine
        this.slotMachine.style.boxShadow = `
            0 0 50px rgba(255, 215, 0, 0.8),
            inset 0 0 30px rgba(255, 215, 0, 0.3)
        `;
        
        // Reset effects
        setTimeout(() => {
            this.jackpotFlash.classList.remove('active');
            this.slotMachine.style.boxShadow = '';
        }, 1000);
        
        // Make reels pulse
        this.reels.forEach((reel, index) => {
            setTimeout(() => {
                reel.style.animation = 'reelPulse 0.5s ease-out';
                setTimeout(() => {
                    reel.style.animation = '';
                }, 500);
            }, index * 100);
        });
    }
    
    addShakeEffect() {
        this.slotMachine.classList.add('shake');
        setTimeout(() => {
            this.slotMachine.classList.remove('shake');
        }, 600);
    }
    
    createConfetti() {
        const colors = ['#ff1493', '#39ff14', '#8a2be2', '#ffd700'];
        const confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti-container';
        confettiContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(confettiContainer);
        
        // Create 50 confetti pieces
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
                transform: rotate(${Math.random() * 360}deg);
            `;
            confettiContainer.appendChild(confetti);
        }
        
        // Remove confetti after animation
        setTimeout(() => {
            document.body.removeChild(confettiContainer);
        }, 5000);
    }
    
    addVisualFeedback() {
        
        this.updateAudioPlayback();
        
        this.updateAudioPlayback();
        // Add glow pulse to slot machine during spin
        this.slotMachine.classList.add('spinning-glow');
        setTimeout(() => {
            this.slotMachine.classList.remove('spinning-glow');
        }, 2500);
        
        this.bgMusic.pause();
        
        this.bgMusic.pause();
    }
}

// Additional CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    .slot-machine.glow-pulse {
        animation: gentleGlow 1s ease-in-out;
    }
    
    @keyframes gentleGlow {
        0%, 100% { box-shadow: 0 0 20px rgba(255, 20, 147, 0.3), inset 0 0 20px rgba(57, 255, 20, 0.1); }
        50% { box-shadow: 0 0 40px rgba(255, 20, 147, 0.5), inset 0 0 30px rgba(57, 255, 20, 0.2); }
    }
    
    .slot-machine.spinning-glow {
        box-shadow: 
            0 0 30px rgba(255, 20, 147, 0.6),
            inset 0 0 25px rgba(57, 255, 20, 0.3) !important;
    }
    
    .slot-machine.shake {
        animation: shake 0.6s ease-in-out;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
        20%, 40%, 60%, 80% { transform: translateX(2px); }
    }
    
    @keyframes reelPulse {
        0%, 100% { transform: scale(1); border-color: #39ff14; }
        50% { transform: scale(1.1); border-color: #ffd700; }
    }
    
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Additional CSS animations via JavaScript
const style2 = document.createElement('style');
style2.textContent = `
    .slot-machine.glow-pulse {
        animation: gentleGlow 1s ease-in-out;
    }
    
    @keyframes gentleGlow {
        0%, 100% { box-shadow: 0 0 20px rgba(255, 20, 147, 0.3), inset 0 0 20px rgba(57, 255, 20, 0.1); }
        50% { box-shadow: 0 0 40px rgba(255, 20, 147, 0.5), inset 0 0 30px rgba(57, 255, 20, 0.2); }
    }
    
    .slot-machine.spinning-glow {
        box-shadow: 
            0 0 30px rgba(255, 20, 147, 0.6),
            inset 0 0 25px rgba(57, 255, 20, 0.3) !important;
    }
    
    .slot-machine.shake {
        animation: shake 0.6s ease-in-out;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
        20%, 40%, 60%, 80% { transform: translateX(2px); }
    }
    
    @keyframes reelPulse {
        0%, 100% { transform: scale(1); border-color: #39ff14; }
        50% { transform: scale(1.1); border-color: #ffd700; }
    }
    
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style2);

// Initialize the slot machine when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const slotMachine = new SlotMachine();
    
    // Start particle effects after a delay
    setTimeout(createFloatingParticles, 1000);
});

// Add some ambient visual effects
function createFloatingParticles() {
    const particles = [];
    const maxParticles = window.innerWidth <= 768 ? 16 : 20; // Limit on mobile
    
    for (let i = 0; i < maxParticles; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: #39ff14;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            box-shadow: 0 0 5px #39ff14;
        `;
        
        document.querySelector('.background-effects').appendChild(particle);
        particles.push(particle);
    }
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    particles.forEach((particle, index) => {
        const animateParticle = () => {
            if (document.hidden || prefersReducedMotion) {
                setTimeout(animateParticle, 1000);
                return;
            }
            
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            const duration = 3000 + Math.random() * 2000;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = Math.random() * 0.3 + 0.1;
            
            setTimeout(animateParticle, duration);
        };
        
        setTimeout(animateParticle, index * 200);
    });
}