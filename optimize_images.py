import os
from PIL import Image
import sys

def optimize_images(directory):
    if not os.path.exists(directory):
        print(f"Directory not found: {directory}")
        return

    print(f"Scanning {directory}...")
    
    extensions = {'.png', '.jpg', '.jpeg', '.webp'}
    count = 0
    saved_size = 0

    for root, _, files in os.walk(directory):
        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext in extensions:
                file_path = os.path.join(root, file)
                size = os.path.getsize(file_path)
                
                # Only optimize if > 200KB or if it's png/jpg
                if size > 200 * 1024 or ext != '.webp':
                    try:
                        with Image.open(file_path) as img:
                            # Convert to RGB (remove alpha only if saving as jpg, but webp supports alpha)
                            # Resize if too big
                            if img.width > 1920:
                                ratio = 1920 / img.width
                                new_height = int(img.height * ratio)
                                img = img.resize((1920, new_height), Image.Resampling.LANCZOS)
                            
                            # Create new path with .webp extension
                            new_file_path = os.path.splitext(file_path)[0] + '.webp'
                            
                            # Optimize and save
                            img.save(new_file_path, 'WEBP', quality=80, optimize=True)
                            
                            new_size = os.path.getsize(new_file_path)
                            reduction = size - new_size
                            
                            if reduction > 0:
                                print(f"Optimized: {file} ({size/1024:.0f}KB -> {new_size/1024:.0f}KB)")
                                saved_size += reduction
                                count += 1
                                
                    except Exception as e:
                        print(f"Failed to optimize {file}: {e}")

    print(f"\nOptimization Complete!")
    print(f"Processed {count} images.")
    print(f"Total space saved (if originals replaced): {saved_size / (1024*1024):.2f} MB")

if __name__ == "__main__":
    optimize_images("Ecommerce Website/img")
