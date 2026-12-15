#!/data/data/com.termux/files/usr/bin/bash
cd ~/NORTH-KINGDOM-V2
termux-wake-lock 2>/dev/null || true
pkill -f "node bot.js" 2>/dev/null || true
pkill -f "node tunnel.js" 2>/dev/null || true
sleep 1
: > bot.log
: > tunnel.log
nohup node bot.js >> bot.log 2>&1 &
sleep 3
nohup node tunnel.js >> tunnel.log 2>&1 &
sleep 4
echo "=== bot.log ==="
tail -n 15 bot.log
echo "=== tunnel.log ==="
tail -n 8 tunnel.log
echo "=== STATUS ==="
grep -a "PAIRING_CODE" bot.log | tail -n 1 || true
grep -a "BOT_CONNECTED" bot.log | tail -n 1 || true
grep -a "TUNNEL_URL_PUSHED" tunnel.log | tail -n 1 || true
