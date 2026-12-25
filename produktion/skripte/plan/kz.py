import sys
s=open(sys.argv[1]).read()
for a,b in {'"providers":[{"network":"facebook"},{"network":"instagram"},{"network":"tiktok"},{"network":"youtube"}],':'~P~','"facebookData":{"type":"REEL"},"instagramData":{"type":"REEL","showReelOnFeed":true,"isAiGenerated":true},':'~FI~','"autoPublish":true,"draft":false,':'','https://raw.githubusercontent.com/Diyarmas/content-maschine/':'~G~','"madeForKids":false,"isAiGeneratedContent":true':'~K~','"privacyOption":"PUBLIC_TO_EVERYONE",':'~O~','"timezone":"Europe/Berlin"':'~Z~','"type":"short","privacy":"public",':'~S~'}.items(): s=s.replace(a,b)
print(s)
