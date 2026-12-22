@echo off
cd /d %~dp0
set PORT=3000
set DATABASE_URL=postgres://postgres:postgres@localhost:5432/sale_app
set JWT_SECRET=test
node index.js