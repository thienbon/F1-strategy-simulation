
# 🏎️ Formula 1 Tire Strategy and Lap Time Simulator

This project now includes both:
- An interactive web app for live race strategy exploration and visualization
- The original Jupyter notebook for model training and simulation experiments

It simulates tire strategy and lap time prediction in Formula 1 based on track layout, weather conditions, and car performance. It also includes a deep learning model that predicts the optimal **tire type from track images under different weather conditions**.

---

## 📦 Features

### 🔁 Simulation Engine
- Predict lap times for tracks like the **Monaco Grand Prix** using:
  - Car stats (top speed, cornering, braking, downforce)
  - Track segment types (straight vs corner)
  - Weather effects (rain penalty, tire wear)
- Accurate lap time estimation using physics-inspired math
- Simulated conditions: Dry, Wet, Intermediate
- Pit stop strategy planner (based on tire degradation and lap delta)

### 🧠 Deep Learning (Image-Based Classification)
- Uses a CNN model to **classify track images and weather context into optimal tire types**
- Five tire classes: `Soft`, `Medium`, `Hard`, `Intermediate`, `Wet`
- Dataset collected using **web scraping with BingImageCrawler**
- Images cleaned, labeled, and classified using Keras/TensorFlow pipeline
- Realistic classification based on visual track appearance (e.g., dry asphalt vs spray conditions)

### 🏁 Team Comparison
- Lap time simulation for F1 teams including:
  - **Ferrari**
  - **Red Bull**
  - **Mercedes**
  - **McLaren**
  - **Aston Martin**
- Realistic car statistics and performance models

---

## 🌐 Web App (Interactive)

A modern single‑page app is included in the repo. Open `index.html` directly or run a local server via `run_webapp.bat`.

### What you can do
- Track Analysis: upload a track image to get a tire recommendation with strategy tips
- Race Simulator: select team, weather and strategy to generate lap times, tire wear and pit stops
- Monaco Track: browse segments and see track stats
- Team Performance: compare teams across core performance metrics

### New interaction: expandable charts
- In the Race Simulator, click a chart card (Lap Time or Tire Wear) to open a full‑screen, animated view
- Close with the ✕ button, clicking the backdrop, or press Esc

### Demo

![Web App – Dashboard](WebShowCase1.png)

![Web App – Expanded Chart](WebShowCase2.png)

---

## 📈 Example Output

```
Estimated Lap Time for Ferrari at Monaco (Dry): 74.38 seconds
Estimated Lap Time for Ferrari at Monaco (Rain): 87.12 seconds

Tire Type Prediction from Track Image:
> Predicted Tire: Intermediate (based on damp, cloudy track photo)
```

---

## 📌 Future Roadmap

- Add real race telemetry (openf1.io / FastF1)
- Reinforcement Learning for pit stop optimization
- Train a multimodal DL model (track image + weather + car stats → lap time)
- Web app or Streamlit dashboard for interactive simulation

---

## 📂 Dataset Sources

- Track and weather images scraped from Bing
- Monaco GP layout traced for segment-based simulation
- Car specs approximated from public F1 stats (2023–2024)


