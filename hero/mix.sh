#!/bin/bash
# Paris hero loop: ten Pexels clips, from day through sunset and blue hour to night, 0.9 s crossfades.
# The last shot fades into the first second of the first one, so the loop restarts without a jump.
# Clips: 1 2 4 5 6 (day, sunset) and A B E G H (dusk, night); see README.md.
set -e
S=3.6; T=0.9
N="fps=25,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,format=yuv420p"
# slow push-in for the locked-off shots (rendered at 2x first, so the zoom does not jitter)
Z="fps=25,scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,zoompan=z='1+0.06*on/90':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=25,setsar=1,format=yuv420p"
DAY="eq=contrast=1.04:saturation=1.10"
ffmpeg -v error -y -threads 4 \
  -ss 1.4 -t $S   -i 1.mp4 \
  -ss 2   -t $S   -i 4.mp4 \
  -ss 11  -t $S   -i 6.mp4 \
  -ss 2   -t $S   -i 2.mp4 \
  -ss 1   -t $S   -i 5.mp4 \
  -ss 3   -t 12.2 -i B.mp4 \
  -ss 2.5 -t 5.6  -i A.mp4 \
  -ss 3   -t 7.4  -i G.mp4 \
  -ss 20  -t $S   -i E.mp4 \
  -ss 29  -t 7.4  -i H.mp4 \
  -ss 0.5 -t $T   -i 1.mp4 \
  -filter_complex "
   [0:v]$N,$DAY[s0];
   [1:v]$Z,$DAY[s1];
   [2:v]$N,eq=saturation=1.08[s2];
   [3:v]$Z,eq=saturation=1.08[s3];
   [4:v]$Z,eq=gamma=1.18:saturation=1.08[s4];
   [5:v]setpts=PTS/3.3,$N,eq=saturation=1.08[s5];
   [6:v]setpts=PTS/1.5,$N,eq=gamma=1.10[s6];
   [7:v]setpts=PTS/2,$N[s7];
   [8:v]$N,eq=gamma=1.25:saturation=1.15[s8];
   [9:v]setpts=PTS/2,$N,eq=gamma=1.12:contrast=1.06:saturation=1.2[s9];
   [10:v]$N,$DAY[h];
   [s0][s1]xfade=transition=fade:duration=$T:offset=2.7[x1];
   [x1][s2]xfade=transition=fade:duration=$T:offset=5.4[x2];
   [x2][s3]xfade=transition=fade:duration=$T:offset=8.1[x3];
   [x3][s4]xfade=transition=fade:duration=$T:offset=10.8[x4];
   [x4][s5]xfade=transition=fade:duration=$T:offset=13.5[x5];
   [x5][s6]xfade=transition=fade:duration=$T:offset=16.2[x6];
   [x6][s7]xfade=transition=fade:duration=$T:offset=18.9[x7];
   [x7][s8]xfade=transition=fade:duration=$T:offset=21.6[x8];
   [x8][s9]xfade=transition=fade:duration=$T:offset=24.3[x9];
   [x9][h]xfade=transition=fade:duration=$T:offset=27[v]" \
  -map "[v]" -an -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p master.mp4
