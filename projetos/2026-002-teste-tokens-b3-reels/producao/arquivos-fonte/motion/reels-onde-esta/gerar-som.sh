#!/usr/bin/env bash
# [DADOS DE DEMONSTRAÇÃO] — 2026-002-teste-tokens-b3-reels · motion-director · 2026-12-14
# Som do Reels sintetizado localmente com FFmpeg (produção própria, sem amostras de terceiros).
# Pad grave (Lá 2 + Mi 3 + Lá 3 + Dó# 4) com passa-baixa · toque suave em 3,7 s (pouso do ponto) · toque grave em 12,0 s (assinatura).
# Uso: bash gerar-som.sh <saida.wav>   (versão em uso: assets/audio/som-reels-onde-esta-v01.wav)
set -euo pipefail
OUT="${1:?informe o arquivo de saída}"
TMP="$(mktemp --suffix=.wav)"
ffmpeg -hide_banner -loglevel error -y \
 -f lavfi -i "aevalsrc='0.20*sin(2*PI*110*t)+0.14*sin(2*PI*164.81*t)+0.10*sin(2*PI*220*t+0.6)+0.05*sin(2*PI*277.18*t)*(0.5+0.5*sin(2*PI*0.13*t))':s=48000:d=15" \
 -f lavfi -i "aevalsrc='if(gte(t,3.7), (0.35*sin(2*PI*659.25*(t-3.7))+0.15*sin(2*PI*1318.5*(t-3.7)))*exp(-3.2*(t-3.7))*(1-exp(-120*(t-3.7))), 0)':s=48000:d=15" \
 -f lavfi -i "aevalsrc='if(gte(t,12.0), (0.28*sin(2*PI*440*(t-12))+0.12*sin(2*PI*659.25*(t-12)))*exp(-2.2*(t-12))*(1-exp(-80*(t-12))), 0)':s=48000:d=15" \
 -filter_complex "[0]lowpass=f=900,afade=t=in:st=0:d=0.6,afade=t=out:st=13.6:d=1.4[pad];[1]aecho=0.8:0.6:180:0.25[t1];[2]aecho=0.8:0.6:220:0.25[t2];[pad][t1][t2]amix=inputs=3:normalize=0,pan=stereo|c0=c0|c1=c0,loudnorm=I=-16:TP=-2:LRA=11,aresample=48000[a]" \
 -map "[a]" -t 15 -c:a pcm_s16le "$TMP"
ffmpeg -hide_banner -loglevel error -y -i "$TMP" -af "apad=whole_dur=15" -t 15 -c:a pcm_s16le "$OUT"
rm -f "$TMP"
# Finalização do MP4 (após `npx hyperframes@0.10.23 render -q delivery -f 30 -o master.mp4`):
# ffmpeg -i master.mp4 -c:v copy -c:a aac -b:a 192k -ar 48000 -af "loudnorm=I=-14:TP=-1.5:LRA=11" -movflags +faststart -t 15 reels-onde-esta-vNN.mp4
