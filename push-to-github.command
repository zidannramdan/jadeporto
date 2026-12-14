#!/bin/bash
# ---------------------------------------------------------------
# Commit & push folder ini ke GitHub: github.com/zidannramdan/jadeporto (branch main)
# Semua aset (gambar, font, Lenis) sudah lokal di assets/.
# Setelah push, impor repo di vercel.com/new (Framework: Other, tanpa build command).
# Mac: klik dua kali file ini (jika diblokir: klik kanan > Open).
# ---------------------------------------------------------------
cd "$(dirname "$0")" || exit 1
REMOTE="https://github.com/zidannramdan/jadeporto.git"
BRANCH="main"
pause() { echo ""; read -n1 -r -p "Tekan tombol apa saja untuk menutup..." _; echo ""; }

echo "== Portfolio -> GitHub =="
echo "Folder : $(pwd)"
echo "Remote : $REMOTE ($BRANCH)"
echo ""

# 1) Pastikan tidak ada aset yang masih menunjuk ke server luar
if grep -q 'framerusercontent.com/images' data/site.js || grep -q 'api.fontshare.com' ./*.html || grep -q 'cdn.jsdelivr.net' ./*.html; then
  echo "Masih ada aset eksternal, mengunduh dulu..."
  bash ./download-images.command || { echo "Ada aset yang gagal diunduh. Periksa koneksi lalu jalankan lagi."; pause; exit 1; }
  echo ""
fi

# 2) Git tersedia?
if ! command -v git >/dev/null 2>&1; then
  echo "Git belum terpasang. Jalankan di Terminal:  xcode-select --install"
  pause; exit 1
fi

# 3) Login GitHub: pakai GitHub CLI bila ada (paling mudah)
if command -v gh >/dev/null 2>&1; then
  if ! gh auth status >/dev/null 2>&1; then
    echo "Login GitHub diperlukan (sekali saja). Ikuti petunjuk di bawah:"
    gh auth login --hostname github.com --git-protocol https --web || true
  fi
  gh auth setup-git >/dev/null 2>&1 || true
fi

# 4) Siapkan repo lokal
git init -q 2>/dev/null                      # aman dijalankan ulang
git symbolic-ref HEAD "refs/heads/$BRANCH" 2>/dev/null || true
if git remote get-url origin >/dev/null 2>&1; then git remote set-url origin "$REMOTE"; else git remote add origin "$REMOTE"; fi
git config user.name  >/dev/null 2>&1 || git config user.name  "Jaden T Brown"
git config user.email >/dev/null 2>&1 || git config user.email "134906225+zidannramdan@users.noreply.github.com"

# 5) Commit
git add -A
if git diff --cached --quiet; then
  echo "Tidak ada perubahan baru untuk di-commit."
else
  n=$(git diff --cached --name-only | wc -l | tr -d ' ')
  msg="Update portfolio ($(date '+%Y-%m-%d %H:%M'))"
  git rev-parse --verify HEAD >/dev/null 2>&1 || msg="Portfolio site: static rebuild of Framer template with local assets"
  git commit -q -m "$msg" && echo "Commit dibuat: $n file — \"$msg\""
fi
git branch -M "$BRANCH"

# 6) Push
echo ""
echo "Push ke GitHub..."
if git push -u origin "$BRANCH"; then
  echo ""
  echo "Berhasil!  https://github.com/zidannramdan/jadeporto"
  echo ""
  echo "Deploy pertama kali:"
  echo "  1. Buka https://vercel.com/new"
  echo "  2. Import repo 'jadeporto'"
  echo "  3. Framework Preset: Other  |  Build Command: (kosong)  |  Output: (kosong)"
  echo "  4. Deploy"
  echo "Setelah itu, setiap kali skrip ini dijalankan, Vercel deploy ulang otomatis."
else
  echo ""
  echo "Push gagal."
  echo "- Jika diminta password: gunakan Personal Access Token (github.com/settings/tokens),"
  echo "  bukan password akun. Atau pasang GitHub CLI (brew install gh) lalu jalankan skrip ini lagi."
  echo "- Jika ditolak karena repo sudah berisi commit lain: jalankan"
  echo "    git pull --rebase origin $BRANCH   lalu skrip ini lagi."
fi
pause
