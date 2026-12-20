#!/nyx/local/bin/ksh
cd images
rm a*.jpg
ls *.JPG|cat -n > ../images.txt
cut -d "	" -f2 ../images.txt |sed -e "s/^/ln \-s /" > ../img-src.sh
cut -d "	" -f1 ../images.txt |sed -e "s/ //g" -e "s/^/a/" -e "s/$/.jpg/" > ../img-tgt.sh
paste ../img-src.sh ../img-tgt.sh > ../images.sh
sh ../images.sh
cd -
