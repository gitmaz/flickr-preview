@echo off
REM WP-CLI Batch File for Windows
REM Usage: wp.bat [wp-cli commands]
REM Example: wp.bat --info
REM Example: wp.bat core download
REM Example: wp.bat plugin install hello-dolly

php wp-cli.phar %*
