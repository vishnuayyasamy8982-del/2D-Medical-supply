/**
 * Procedural Web Audio API sound effects and background music manager
 * for G0994 - MEDICAL SUPPLY.
 */
export class AudioSystem {
    constructor() {
        this.ctx = null;
        this.sfxEnabled = true;
        this.musicEnabled = true;
        this.volume = 0.6;
        this.musicTimer = null;
    }

    /**
     * Lazily initializes or resumes the AudioContext on user interaction.
     */
    ensureContext() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) {
                return null;
            }
            this.ctx = new AudioCtx();
        }
        if (this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {});
        }
        return this.ctx;
    }

    setSfxEnabled(enabled) {
        this.sfxEnabled = Boolean(enabled);
    }

    setMusicEnabled(enabled) {
        this.musicEnabled = Boolean(enabled);
        if (!this.musicEnabled) {
            this.stopMusic();
        } else {
            this.startMusic();
        }
    }

    setVolume(value) {
        this.volume = Math.max(0, Math.min(1, Number(value)));
    }

    playTone(freq, duration, type = "sine", gainScale = 0.2, delay = 0) {
        if (!this.sfxEnabled || this.volume <= 0) {
            return;
        }
        const ctx = this.ensureContext();
        if (!ctx) {
            return;
        }

        const startTime = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(
            Math.max(0.001, this.volume * gainScale),
            startTime + 0.02
        );
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + duration + 0.02);
    }

    playCollect() {
        this.playTone(587.33, 0.1, "triangle", 0.22, 0);
        this.playTone(880, 0.14, "triangle", 0.22, 0.06);
    }

    playDeliver() {
        this.playTone(523.25, 0.12, "sine", 0.25, 0);
        this.playTone(659.25, 0.12, "sine", 0.25, 0.08);
        this.playTone(783.99, 0.2, "sine", 0.25, 0.16);
    }

    playWarning() {
        this.playTone(330, 0.14, "sawtooth", 0.14, 0);
        this.playTone(261.63, 0.16, "sawtooth", 0.14, 0.16);
    }

    playComplete() {
        this.playTone(523.25, 0.14, "triangle", 0.25, 0);
        this.playTone(659.25, 0.14, "triangle", 0.25, 0.12);
        this.playTone(1046.5, 0.32, "triangle", 0.28, 0.24);
    }

    playFail() {
        this.playTone(392, 0.18, "sawtooth", 0.18, 0);
        this.playTone(311.13, 0.2, "sawtooth", 0.18, 0.18);
        this.playTone(246.94, 0.32, "sawtooth", 0.18, 0.36);
    }

    startMusic() {
        if (!this.musicEnabled || this.musicTimer !== null) {
            return;
        }
        const notes = [220, 261.63, 293.66, 261.63];
        let step = 0;

        this.musicTimer = window.setInterval(() => {
            if (!this.musicEnabled || this.volume <= 0) {
                return;
            }
            const ctx = this.ensureContext();
            if (!ctx || ctx.state !== "running") {
                return;
            }
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const now = ctx.currentTime;

            osc.type = "sine";
            osc.frequency.setValueAtTime(notes[step % notes.length], now);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(Math.max(0.0005, this.volume * 0.04), now + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.48);
            step += 1;
        }, 650);
    }

    stopMusic() {
        if (this.musicTimer !== null) {
            window.clearInterval(this.musicTimer);
            this.musicTimer = null;
        }
    }
}
