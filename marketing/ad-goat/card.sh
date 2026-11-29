# usage: card.sh out dur layer:time ...
out=$1; dur=$2; shift 2
IN="-loop 1 -t $dur -i bg.png"; FC=""; prev="[0:v]"; n=1
for lt in "$@"; do l=${lt%%:*}; T=${lt##*:}; IN="$IN -loop 1 -t $dur -i $l"
 FC="$FC[$n:v]format=rgba,fade=t=in:st=$T:d=0.4:alpha=1[l$n];${prev}[l$n]overlay=x=0:y='if(lt(t,$T),24,max(0,24-(t-$T)*70))'[o$n];"; prev="[o$n]"; n=$((n+1)); done
ffmpeg -v error -y $IN -filter_complex "${FC}${prev}fps=24,format=yuv420p,setsar=1[v]" -map "[v]" -t $dur -c:v libx264 -preset veryfast -crf 18 $out
