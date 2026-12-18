# Otaku's Bus Mod

**Version 1.0.0 | Bus Expansion | Subway Builder 1.8.3+**

Build beyond the subway. Otaku's Bus Mod expands Subway Builder with a flexible surface transit network, from neighborhood shuttles and local buses to high-capacity rapid transit and electric trolleybuses. Build affordable feeder routes, dedicated bus corridors and regional connections that complement your rail network.

## Features

- **12 bus types:** Shuttle Bus, 30-Foot Transit Bus, Standard Bus, Articulated Bus, BRT, Articulated BRT, Bi-Articulated BRT, Trolleybus, Articulated Trolleybus, Double-Decker Bus, Battery-Electric Bus and Coach Bus.
- **Shared road infrastructure:** Normal roads, Bus Lane and Busway presets, plus trolley-only wired corridors. Trolleybuses can also use ordinary bus infrastructure.
- **BRT:** 60-75 meter platforms sized for two articulated buses, with separate rigid and articulated vehicle options.
- **Transit economics:** Vehicle purchase prices, hourly operating and maintenance allowances, annual station maintenance and infrastructure costs.
- **7 station categories:** Local Bus Stop, Sheltered Bus Stop, Express Bus Stop, BRT Platform, Transit Center, Regional Transit Hub, Coach Terminal.
- **Short bus boarding times:** Configured base dwell times of 8-15 seconds.

## Installation

1. Download the release ZIP and extract it.
2. Open Subway Builder's mod manager and locate its mods folder.
3. Create a folder named `otakus-bus-mod`.
4. Place `manifest.json` and `index.js` directly inside that folder.
5. Enable the mod and restart the game.

## Playing the mod

Use Standard Bus for ordinary road construction, Bus Lane for dedicated lanes and Busway for exclusive corridors. Use Busway or BRT track for longer platforms. Trolleybuses can use shared road approaches to depots, but ordinary buses cannot use wired-only track. Use native station grouping for transfers and native yards for fleet storage.

## Known limitations

The mod uses the native train registration API, not a separate road traffic simulator.

- Bus Lane and Busway may also appear as vehicle choices; independent lane enforcement and corridor speed limits are not implemented.
- Native signaling, crossover requirements and pathfinding still apply. Quad-track layouts may help express services overtake where the engine permits.
- Long BRT platforms are physically sized for two buses; simultaneous boarding is not guaranteed.
- Articulated vehicles use multiple native cars; custom accordion joints and double-decker bodies are not guaranteed.
- Maintenance is included in hourly operating costs. Station prices and maintenance are tied to native infrastructure definitions rather than independent station categories.

Include the game version, mod version, and error messages when reporting an issue.
