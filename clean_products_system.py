import os
import time
import sys
from pathlib import Path

# --- SYSTEM CONFIGURATION ---
WATCH_FOLDER = "Drop_Images_Here"
OUTPUT_FOLDER = "Cleaned_Output"
SUPPORTED_FORMATS = ('.jpg', '.jpeg', '.png', '.webp')

try:
    from rembg import remove
    from PIL import Image
except ImportError:
    print("\n" + "!"*50)
    print(" SYSTEM ERROR: Missing Required Libraries")
    print(" Please run: pip install rembg pillow")
    print("!"*50 + "\n")
    sys.exit(1)

def ensure_folders():
    for folder in [WATCH_FOLDER, OUTPUT_FOLDER]:
        if not os.path.exists(folder):
            os.makedirs(folder)
            print(f"[*] Created system folder: {folder}")

def process_image(filename):
    input_path = os.path.join(WATCH_FOLDER, filename)
    output_path = os.path.join(OUTPUT_FOLDER, f"{Path(filename).stem}_no_bg.png")
    
    try:
        print(f"\n[AI] Cleaning background: {filename}...")
        with Image.open(input_path) as img:
            # Remove background using RemBG
            result = remove(img)
            # Save as professional transparent PNG
            result.save(output_path, "PNG")
        
        print(f"[✓] Success! Saved to: {OUTPUT_FOLDER}")
        
        # Move original to a 'Processed' subfolder or delete
        processed_dir = os.path.join(WATCH_FOLDER, "original_files")
        if not os.path.exists(processed_dir):
            os.makedirs(processed_dir)
        
        os.rename(input_path, os.path.join(processed_dir, filename))
        
    except Exception as e:
        print(f"[X] AI Error processing {filename}: {e}")

def run_system():
    ensure_folders()
    print("\n" + "="*50)
    print(" FINA AUTO-BACKGROUND REMOVAL SYSTEM ")
    print(" STATUS: ACTIVE & WATCHING ")
    print(f" ACTION: Drop images into '{WATCH_FOLDER}' folder")
    print("="*50 + "\n")

    try:
        while True:
            # Check for new files in the watch folder
            files = [f for f in os.listdir(WATCH_FOLDER) if f.lower().endswith(SUPPORTED_FORMATS)]
            
            if files:
                print(f"[*] Detected {len(files)} new image(s)...")
                for file in files:
                    process_image(file)
                print("\n[*] System clear. Waiting for more images...")
            
            time.sleep(2) # Poll every 2 seconds
            
    except KeyboardInterrupt:
        print("\n[!] System stopping... Goodbye!")

if __name__ == "__main__":
    run_system()
