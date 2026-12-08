"""Turns the copied web app in www/ into the iPhone app. Run by copy-web.sh. Fails loudly if the web app changed shape."""
import re, shutil, sys
W = 'www/'
def sub(path, old, new, count=1):
    s = open(W+path).read()
    assert s.count(old) >= 1, f"{path}: couldn't find {old[:60]!r}"
    open(W+path, 'w').write(s.replace(old, new, count))
shutil.copy('iphone/iphone.js', W+'iphone.js')
sub('index.html', '<script src="shell.js', '<script src="iphone.js"></script>\n<script src="shell.js')
sub('index.html', 'var sa=navigator.standalone===true', 'var sa=!!window.LA_IPHONE||navigator.standalone===true')
sub('shell.js', 'p = new URLSearchParams({client_id:CLIENT_ID, redirect_uri:HERE,', 'p = new URLSearchParams({client_id:CLIENT_ID, redirect_uri:window.LA_REDIRECT||HERE,')
sub('shell.js', 'state:location.hash||""});', 'state:(window.LA_nativeAuth?"la-iphone|":"")+(location.hash||"")});')
sub('shell.js', 'location.href = "https://accounts.google.com/o/oauth2/v2/auth?" + p.toString();', 'var gu = "https://accounts.google.com/o/oauth2/v2/auth?" + p.toString(); if (window.LA_nativeAuth) { window.LA_nativeAuth(gu, silent); return; } location.href = gu;')
sub('shell.js', 'return capi(CA, {method:"POST"', 'if (window.LA_notify) window.LA_notify(i); return capi(CA, {method:"POST"')
sub('index.html', '<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<style>body{padding-top:env(safe-area-inset-top)}body.lite,body{scroll-padding-top:env(safe-area-inset-top)}</style>')
print("iPhone patch applied")
