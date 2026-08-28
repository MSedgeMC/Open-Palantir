# Open Palantir

A drop-in, keyless 3D globe for exploring public signals around the world.

**No API key. No credit card. No paid map account. No free trial. No signup.**

The app starts in a free OSM/Re:Earth map mode and runs locally in your browser. Install it, start it, and explore live public data without configuring anything first.

## Preview

![Open Palantir globe interface](docs/media/hero-open-source-reveal.gif)

## Start using it

Requirements: Node.js 24.14.x or 26.x.

```bash
git clone https://github.com/MSedgeMC/open-palantir.git
cd open-palantir
npm install
npm run dev -- --host localhost --port 4173
```

Open [http://localhost:4173](http://localhost:4173).

That is all you need. You do not need to create a `.env` file or enter a key for the default experience.

## What works in free mode

- Keyless 3D globe with OpenStreetMap and Re:Earth imagery
- Live aircraft and military flight tracking where public feeds are available
- Satellites and ISS tracking from current orbital data
- Earthquakes from the USGS
- Public CCTV locations and projected camera views
- World radio stations and station-to-station globe navigation
- Bikeshare availability
- Mapped installations, datacenters, dams, submarine cables, and neighborhood overlays
- Clearly labeled traffic simulation when live traffic data is unavailable
- Click-to-track, trails, metadata cards, nearby contacts, and reset-to-globe
- Cockpit mode for aircraft and cinematic camera tours
- CRT, NVG, FLIR, Noir, and Snow visual modes
- Detection overlay, tactical HUD, route drawing, measuring, and shareable view links
- Local-first data handling with no account or hosted dashboard required

Some public feeds have their own rate limits or may be temporarily unavailable. The interface shows whether a layer is live, delayed, simulated, partial, or unavailable instead of pretending otherwise.

## Built to feel simple

The free edition includes a cleaner, more user-friendly interface designed for quick scanning:

- Warm creamy surfaces with calm green accents and readable contrast
- Managed controls with progressive disclosure instead of a crowded cockpit
- A compact map-source tray for switching between available map views
- Local SVG icons instead of emoji controls
- First-run missions that help new users start exploring immediately
- Clear source, freshness, and availability states for every layer
- Keyboard shortcuts for experienced users without hiding the main controls

It is also tuned for smoother everyday browsing with a lighter default WebGL path, device-aware resolution, lower-cost multisampling, capped dense labels, and lazy optional map resources. Set `GEV_CAPTURE_MODE=1` only when recording or taking high-quality WebGL captures.

## Quick controls

| Action | Control |
| --- | --- |
| Search a place | Search field or `Ctrl/Cmd + K` |
| Change visual style | `1`–`7` |
| Toggle the HUD | `H` |
| Toggle detection | `D` |
| Enter cockpit | `C` |
| Leave a focused view | `Esc` |
| Return to the full globe | Reset Globe |

Click any visible contact to focus it. Use the map-source tray to switch between OSM, Bing aerial, labels, and optional 3D building context.

## Optional integrations

No key is required to use the free mode. If you later choose to add integrations, they are opt-in and can be left empty:

- `OPENAI_API_KEY` enables voice commands and AI summaries.
- `TOMTOM_API_KEY` can replace the keyless traffic simulation with live traffic flow.
- `AISSTREAM_API_KEY` enables the live vessel stream.
- `FIRMS_MAP_KEY` enables NASA FIRMS active-fire data.
- `CESIUM_ION_TOKEN` enables optional OSM 3D Buildings, Bing imagery, or Cesium terrain.
- Google Maps is not required and is not part of the default free map experience.

Never add a secret to a `VITE_` variable or commit a real `.env` file. The included `.env.example` is only for optional integrations.

## Run checks

```bash
npm run build
npm test
```

## Data and responsible use

Open Palantir visualizes public data. It is intended for exploration, education, demos, and creative work—not as authoritative intelligence or a safety-critical system. Respect the terms, attribution requirements, privacy expectations, and rate limits of each upstream data provider.

Key free-mode sources include [OpenStreetMap](https://www.openstreetmap.org/), [USGS](https://earthquake.usgs.gov/), [CelesTrak](https://celestrak.org/), [adsb.lol](https://adsb.lol/), [OpenSky Network](https://opensky-network.org/), [Radio Browser](https://www.radio-browser.info/), and public city camera feeds. See [DATA_SOURCES.md](DATA_SOURCES.md) for the full source list.

## Credit

The original **God's Eye View** project was created by **[Bilawal Sidhu](https://github.com/bilawalsidhu)**.

This Open Palantir edition was adapted by **MSedge / [MSedgeMC](https://github.com/MSedgeMC)**, including the keyless free mode, rendering optimization, modern UI/UX redesign, SVG icon system, and new branding.

Contributions and fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [LICENSE](LICENSE).

Released under the MIT License.
