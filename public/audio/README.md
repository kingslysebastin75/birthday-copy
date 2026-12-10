# Background Music for Birthday Website

## 🎵 Required Audio File

Please place your background music file here with the exact filename:

**`birthday-music.mp3`**

## 📝 How to Add Your Music

1. **Prepare your music file:**
   - Choose a soft, emotional, cinematic track
   - File format: MP3 recommended (works in all browsers)
   - Keep file size reasonable (under 5MB is ideal)

2. **Add to this directory:**
   - Copy your music file to this folder
   - Rename it to `birthday-music.mp3`

3. **Test the website:**
   - The music will automatically play when user clicks ENTER
   - Volume is set to 35% by default
   - Music loops continuously

## ⚙️ Technical Details

- Path in code: `/audio/birthday-music.mp3`
- Volume: 35% (adjustable in `src/components/BackgroundMusic.jsx`)
- Loop: Enabled
- Autoplay: Starts on user interaction (ENTER button)

## 🎨 Music Recommendations

For the cinematic birthday experience, consider music that is:
- Soft and emotional
- Cinematic/ambient style
- Not too loud or distracting
- Loop-friendly (seamless transition)

Example styles:
- Soft piano melodies
- Ambient orchestral
- Gentle electronic pads
- Emotional film scores

## 🔧 Customization

To adjust volume, edit `src/components/BackgroundMusic.jsx`:
```javascript
audio.volume = 0.35 // Change this value (0.0 to 1.0)
```