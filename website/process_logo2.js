const { Jimp } = require('jimp');

async function processImage() {
  try {
    const image = await Jimp.read('public/logo.png');
    console.log("Image dimensions", image.bitmap.width, image.bitmap.height);
    
    // We'll write this out to a new file so we don't hit Next.js cache issues
    
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      var red = this.bitmap.data[idx + 0];
      var green = this.bitmap.data[idx + 1];
      var blue = this.bitmap.data[idx + 2];
      var alpha = this.bitmap.data[idx + 3];

      // We want to turn the dark parts (shield, text) to white.
      // The blue parts have very high blue/green values compared to red.
      // The dark parts have low values across the board.
      
      // Let's identify the blue. Brand Blue is #007EC6 (0, 126, 198), Sky Blue is #00AEEF (0, 174, 239)
      // So blue parts always have B > 100.
      // If a pixel has high alpha, and B < 100, we can safely assume it's part of the dark structure.
      
      if (alpha > 5) {
        // If it's NOT predominantly blue, it must be the black/grey shield
        if (blue < 100 || (Math.abs(red - blue) < 30 && red < 150)) {
          // It's a dark color (or grey). Turn it white!
          // We can maintain anti-aliasing by mapping intensity.
          // But a simple white replacement works if we just scale rgb up.
          // If it's pure black, we make it pure white:
          
          this.bitmap.data[idx + 0] = 255;
          this.bitmap.data[idx + 1] = 255;
          this.bitmap.data[idx + 2] = 255;
        }
      }
    });

    await image.write('public/logo-white.png');
    console.log('Logo processed into logo-white.png successfully!');
  } catch (err) {
    console.error('Error processing:', err);
  }
}

processImage();
