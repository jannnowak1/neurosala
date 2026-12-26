"""Lista angielskich głosów z biblioteki ElevenLabs do obsady: płeć | wiek | akcent | nazwa | id | opis."""
import json, os, sys, urllib.parse, urllib.request
import glosy  # wczytuje klucz z .env
W = {}
for plec in ('male', 'female'):
    for wiek in ('young', 'middle_aged', 'old'):
        for ak in ('british', 'irish', 'scottish'):
            q = urllib.parse.urlencode({'language': 'en', 'accent': ak, 'gender': plec, 'age': wiek, 'page_size': 40 if ak == 'british' else 8, 'sort': 'usage_character_count_1y'})
            r = urllib.request.Request('https://api.elevenlabs.io/v1/shared-voices?' + q, headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY']})
            for v in json.load(urllib.request.urlopen(r, timeout=30))['voices']:
                if v['voice_id'] in W or v.get('rate', 1) > 1: continue
                W[v['voice_id']] = 1
                print(plec[0], wiek[:3], ak[:3], v['name'][:38], v['voice_id'], v.get('descriptive', ''), '·', v.get('use_case', '')[:10], '·', (v.get('description') or '')[:70].replace('\n', ' '), sep=' | ')
