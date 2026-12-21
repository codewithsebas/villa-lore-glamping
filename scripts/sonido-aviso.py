# Sonido de los avisos del panel: una campanita de dos notas (mi y si) con un eco suave, como de montaña.
# Todo sintetizado y solo con la biblioteca estándar (sin muestras de terceros). Genera public/sounds/aviso.m4a:
#   python3 -I scripts/sonido-aviso.py aviso.wav
#   afconvert -f m4af -d aac -b 128000 aviso.wav aviso.m4a && mv aviso.m4a public/sounds/
import math
import struct
import sys
import wave

SR = 44100
DUR = 1.6
out = [0.0] * int(SR * DUR)


# Nota de campana: fundamental y parciales inarmónicos con caída exponencial y un ataque corto.
def bell(start, freq, gain):
    partials = [(1.0, 1.0, 2.2), (2.76, 0.32, 3.5), (5.40, 0.14, 5.0), (8.93, 0.06, 7.0)]
    for i in range(int(SR * (DUR - start))):
        t = i / SR
        env = min(1.0, t / 0.004)
        v = sum(a * math.exp(-t * d) * math.sin(2 * math.pi * freq * m * t) for m, a, d in partials)
        out[int(start * SR) + i] += gain * env * v


bell(0.0, 659.25, 0.42)  # mi5
bell(0.16, 987.77, 0.34)  # si5

# Eco: dos repeticiones más suaves.
dry = out[:]
for delay, g in ((0.22, 0.22), (0.44, 0.1)):
    d = int(delay * SR)
    for i in range(d, len(out)):
        out[i] += dry[i - d] * g

peak = max(abs(x) for x in out) or 1.0
fade = int(0.15 * SR)
frames = b"".join(
    struct.pack("<h", int(32767 * 0.89 * (x / peak) * (min(1.0, (len(out) - i) / fade))))
    for i, x in enumerate(out)
)
with wave.open(sys.argv[1] if len(sys.argv) > 1 else "aviso.wav", "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(frames)
