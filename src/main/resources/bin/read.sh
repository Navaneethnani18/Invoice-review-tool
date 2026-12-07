#!/bin/bash
set -eu
cd "$1"
ulimit -v 1000000
ulimit -f 30000
export OMP_THREAD_LIMIT=1
kind=$(file -b --mime-type input)
case "$kind" in
 application/pdf)
 pages=$(pdfinfo input | awk '/^Pages:/ {print $2}')
 [[ "$pages" =~ ^[1-4]$ ]] || exit 2
 for ((i=1;i<=pages;i++)); do
   pdftotext -layout -f "$i" -l "$i" input page.txt
   if [ "$(tr -d '[:space:]' <page.txt | wc -c)" -ge 35 ]; then cat page.txt
   else pdftoppm -f "$i" -l "$i" -scale-to 2200 -singlefile -png input scan
     tesseract scan.png stdout -l eng --psm 6
   fi
   echo
 done ;;
 image/png|image/jpeg) tesseract input stdout -l eng --psm 6 ;;
 *) exit 2 ;;
esac
