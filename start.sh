#!/data/data/com.termux/files/usr/bin/bash
cd ~/NORTH-KINGDOM-V2
termux-wake-lock 2>/dev/null || true
pkill -f "node bot.js" 2>/dev/null || true
pkill -f "node tunnel.js" 2>/dev/null || true
sleep 1
nohup node bot.js > bot.log 2>&1 &
sleep 2
nohup node tunnel.js > tunnel.log 2>&1 &
sleep 4
echo "=== bot.log ==="
tail -n 8 bot.log 2>/dev/null
echo "=== tunnel.log ==="
tail -n 8 tunnel.log 2>/dev/null
