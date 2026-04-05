const { Jimp } = require('jimp');

async function processImage() {
  try {
    const image = await Jimp.read('public/logo.png');
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      var red = this.bitmap.data[idx + 0];
      var green = this.bitmap.data[idx + 1];
      var blue = this.bitmap.data[idx + 2];
      var alpha = this.bitmap.data[idx + 3];

      if (red < 60 && green < 60 && blue < 60 && alpha > 5) {
        this.bitmap.data[idx + 0] = 255;
        this.bitmap.data[idx + 1] = 255;
        this.bitmap.data[idx + 2] = 255;
      }
    });

    await image.write('public/logo.png');
    console.log('Logo processed successfully!');
  } catch (err) {
    console.error('Error processing:', err);
  }
}

processImage();
