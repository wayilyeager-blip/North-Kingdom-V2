#!/data/data/com.termux/files/usr/bin/bash
cd ~/NORTH-KINGDOM-V2 || exit 1
while true; do
  if ! pgrep -f 'node bot.js' >/dev/null 2>&1; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] BOT_DOWN -> restarting" >> watchdog.log
    nohup node bot.js >> bot.log 2>&1 &
  fi
  sleep 20
done
