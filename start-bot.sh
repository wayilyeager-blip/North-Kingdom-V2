#!/data/data/com.termux/files/usr/bin/bash
cd ~/NORTH-KINGDOM-V2 || exit 1
termux-wake-lock 2>/dev/null
# إيقاف أي نسخة قديمة
pkill -f 'node bot.js' 2>/dev/null
sleep 1
# تدوير السجل إذا كبر
if [ -f bot.log ] && [ $(stat -c%s bot.log 2>/dev/null || echo 0) -gt 2097152 ]; then
  mv bot.log bot.log.old
fi
nohup node bot.js > bot.log 2>&1 &
echo "STARTED_PID=$!"
