import os
from PIL import Image, ImageFilter

INPUT_DIR = 'matcha2'

def process_image(filename):
    path = os.path.join(INPUT_DIR, filename)
    try:
        img = Image.open(path)
        
        # Calculate target dimensions for 16:9 based on height
        # Original is likely 9:16 (tall), so we keep height and increase width
        target_height = img.height
        target_width = int(target_height * 16 / 9)
        
        # Create background
        # Strategy: Resize explicitly to target size to fill, then heavy blur
        bg = img.resize((target_width, target_height))
        bg = bg.filter(ImageFilter.GaussianBlur(radius=50))
        
        # Dim the background slightly to make foreground pop
        # (Optional, but good for focus)
        # band_eval is cleaner but let's stick to simple paste
        
        # Create final image
        final_img = Image.new('RGB', (target_width, target_height))
        final_img.paste(bg, (0, 0))
        
        # Paste original in center
        offset_x = (target_width - img.width) // 2
        final_img.paste(img, (offset_x, 0))
        
        final_img.save(path, quality=95)
        print(f"Processed {filename}")
        
    except Exception as e:
        print(f"Error processing {filename}: {e}")

if __name__ == "__main__":
    if not os.path.exists(INPUT_DIR):
        print(f"Directory {INPUT_DIR} not found.")
    else:
        files = sorted([f for f in os.listdir(INPUT_DIR) if f.endswith('.jpg')])
        print(f"Found {len(files)} images to process...")
        for f in files:
            process_image(f)
