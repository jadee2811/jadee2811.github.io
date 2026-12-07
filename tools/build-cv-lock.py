#!/usr/bin/env python3
"""Encrypt the full CV (the part behind the passcode on /cv and /vi/cv) into data/cv-lock.json.

The plain sources never go in this repo (it is public). Keep them in a private folder:
    cv.pdf         the one-page CV, offered for download after unlock
    cv-full.webp   the same page as a sharp image (pdftoppm -r 200), shown after unlock
assets/cv/cv-preview.webp is the public preview: the same image with everything below the first
role line blurred into the pixels (not CSS), so it cannot be un-blurred.

Run (username and passcode only in the environment, never in a file here):
    CV_USER=... CV_PASS=... python3 tools/build-cv-lock.py /path/to/private-folder

Changing the passcode = run this again with the new CV_PASS and commit data/cv-lock.json.
Crypto: PBKDF2-HMAC-SHA256 (600k rounds) of "username:passcode" -> AES-256-GCM, decrypted in the
browser with Web Crypto by spa.js. A wrong username or passcode simply fails to decrypt.
"""
import base64, json, os, sys
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ITER = 600_000
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else sys.exit(__doc__)
user, pw = os.environ.get('CV_USER', '').strip().lower(), os.environ.get('CV_PASS', '')
if not user or not pw:
    sys.exit('Set CV_USER and CV_PASS in the environment.')

b64 = lambda b: base64.b64encode(b).decode()
salt = os.urandom(16)
key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITER).derive(f'{user}:{pw}'.encode())
aes = AESGCM(key)

def seal(data: bytes):
    iv = os.urandom(12)
    return {'iv': b64(iv), 'ct': b64(aes.encrypt(iv, data, None))}

out = {'v': 1, 'kdf': 'PBKDF2-SHA256', 'iter': ITER, 'salt': b64(salt),
       'check': seal(b'jadeshare-cv'),
       'img': seal(open(os.path.join(src, 'cv-full.webp'), 'rb').read()),
       'pdf': seal(open(os.path.join(src, 'cv.pdf'), 'rb').read())}
dst = os.path.join(root, 'data', 'cv-lock.json')
json.dump(out, open(dst, 'w'), separators=(',', ':'))
print('wrote', os.path.relpath(dst, root), os.path.getsize(dst), 'bytes')
