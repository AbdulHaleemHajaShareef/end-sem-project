# ESP32 RFID Reader Firmware

## Hardware Requirements

- ESP32 Development Board
- RC522 RFID Reader Module
- RFID cards (ISO/IEC 14443A compatible)
- Jumper wires
- Optional: 2 LEDs + resistors for status indication

## Wiring Diagram

```
RC522 Pin → ESP32 Pin
SDA       → GPIO 5
SCK       → GPIO 18
MOSI      → GPIO 23
MISO      → GPIO 19
IRQ       → Not connected
GND       → GND
RST       → GPIO 22
3.3V      → 3.3V

Optional LEDs:
Success LED → GPIO 2 (with 220Ω resistor)
Error LED   → GPIO 4 (with 220Ω resistor)
```

## Arduino IDE Setup

1. Install Arduino IDE (1.8.x or 2.x)
2. Add ESP32 board support:
   - Open File → Preferences
   - Add to Additional Boards Manager URLs:
     ```
     https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
     ```
   - Go to Tools → Board → Boards Manager
   - Search "ESP32" and install

3. Install required libraries:
   - Sketch → Include Library → Manage Libraries
   - Install:
     - `MFRC522` by GithubCommunity
     - `ArduinoJson` by Benoit Blanchon (v6.x)

## Configuration

Before uploading, edit these variables in `rfid_reader.ino`:

```cpp
const char* ssid = "YourWiFiSSID";          // Your WiFi SSID
const char* password = "YourWiFiPassword";   // Your WiFi password
const char* serverUrl = "http://192.168.1.100:5000/api/scan";  // Backend URL
```

## Upload Instructions

1. Connect ESP32 to computer via USB
2. Select board: Tools → Board → ESP32 Dev Module
3. Select port: Tools → Port → (your ESP32 port)
4. Click Upload button
5. Open Serial Monitor (115200 baud) to see output

## Usage

1. Power on ESP32
2. Wait for "System ready" message
3. Tap RFID card on RC522 reader
4. View results on Serial Monitor
5. Success LED blinks if student found
6. Error LED blinks if student not found

## Troubleshooting

**RFID not reading:**
- Check wiring connections
- Ensure RC522 is powered with 3.3V (NOT 5V)
- Try different RFID cards

**WiFi not connecting:**
- Verify SSID and password
- Check WiFi signal strength
- Ensure 2.4GHz WiFi (ESP32 doesn't support 5GHz)

**Backend connection failed:**
- Verify backend is running
- Check server URL and IP address
- Ensure ESP32 and backend are on same network
- Check firewall settings

## Serial Output Example

```
=================================
Smart Campus RFID Reader
=================================
RFID Reader initialized

Connecting to WiFi....
WiFi connected!
IP address: 192.168.1.50

System ready. Please tap your card...

--- Card Detected ---
UID: 12345678
Sending to backend...
Payload: {"uid":"12345678"}
Response code: 200
Response: {"success":true,"message":"Student identified"...}
✓ Student identified!
Name: Abdul Haleem
Register No: RA211100101
Department: CSE
```
