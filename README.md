# 2D Projectile Simulation – Schräger Wurf

Diese App simuliert den **schrägen Wurf** in zwei Dimensionen.  
Der Nutzer kann Anfangsgeschwindigkeit, Abwurfwinkel und Luftwiderstand verändern.  
Jeder simulierte Wurf wird gespeichert und in einer gemeinsamen Auswertung dargestellt.

Entwickelt für den Einsatz im Physik-Praktikum.  
Leitfrage: *Wie beeinflussen Anfangsgeschwindigkeit, Abwurfwinkel und Luftwiderstand die Flugbahn eines Körpers beim schrägen Wurf?*

---

## Physikalisches Modell

Die Anfangsgeschwindigkeit wird in horizontale und vertikale Komponenten zerlegt:

    vx = v0 * cos(alpha)
    vy = v0 * sin(alpha)

Die Gravitation wirkt konstant nach unten (g = 9,81 m/s²).  
Der Luftwiderstand wird als vereinfachtes lineares Modell abgebildet:

    ax = -k * vx
    ay = -g - k * vy

Die Simulation verwendet numerische Integration (Euler-Methode) mit Δt = 0,02 s.

---

## Parameter

| Parameter | Symbol | Bereich | Standard |
|---|---|---|---|
| Anfangsgeschwindigkeit | v₀ | 1 – 100 m/s | 20 m/s |
| Abwurfwinkel | α | 1 – 89° | 45° |
| Luftwiderstand | k | 0 – 0,2 s⁻¹ | 0 |

---

## Installation & Start

**Voraussetzungen:** Node.js ≥ 16

```bash
git clone https://github.com/polo6869/Physik-Projekt.git
cd Physik-Projekt
git checkout claude/blissful-heisenberg-QjJ2C
npm install
npm run dev
```

Die App öffnet sich unter `http://localhost:5173`.

---

## Hinweis zum Luftwiderstandsmodell

Das verwendete lineare Modell (`F = k · v`) ist eine schulische Vereinfachung.  
In der Realität wirkt Luftwiderstand quadratisch (`F = k · v²`).  
Für das Praktikum ist das lineare Modell ausreichend, um den prinzipiellen Einfluss des Luftwiderstands auf Flugweite und -höhe zu demonstrieren.
