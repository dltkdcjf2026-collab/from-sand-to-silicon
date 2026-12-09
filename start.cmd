@echo off
cd /d "%~dp0"
echo Collecting news...
node scripts\fetch-news.mjs
echo.
echo Keep this window open while you read. Close it to stop.
start "" http://localhost:8321
node scripts\serve.mjs
