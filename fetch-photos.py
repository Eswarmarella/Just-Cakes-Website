"""Downloads every photo used by the site into preview-public/photos for `npm run build:preview`."""
import re, pathlib, shutil, subprocess
root = pathlib.Path(__file__).resolve().parent.parent
src = (root/"src/data/catalog.ts").read_text() + (root/"src/data/images.ts").read_text()
out = root/"preview-public"
if out.exists(): shutil.rmtree(out)
shutil.copytree(root/"public", out)
(out/"photos").mkdir()
for pid in sorted(set(re.findall(r"pexels: (\d+)", src))):
    url = f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=1280"
    subprocess.run(["curl", "-sfL", "-o", str(out/f"photos/px-{pid}.jpg"), url], check=True)
for uid in sorted(set(re.findall(r'unsplash: "([^"]+)"', src))):
    url = f"https://images.unsplash.com/{uid}?auto=format&fit=crop&w=1280&q=72&fm=jpg"
    subprocess.run(["curl", "-sfL", "-o", str(out/f"photos/us-{uid}.jpg"), url], check=True)
print("downloaded", len(list((out/"photos").iterdir())), "photos")
