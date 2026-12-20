#!/bin/sh
# Use Chromium's native software compositor instead of emulating a GPU.
exec /usr/bin/chromium --disable-gpu "$@"
