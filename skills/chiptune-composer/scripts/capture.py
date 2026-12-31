"""Rebuild the dry note bank from a local Magical 8bit Plug 2 VST3 (optional)."""
from pathlib import Path
import base64, json, sys, zlib
import numpy as np
from pedalboard import load_plugin

def capture(path):
    plug = load_plugin(str(Path(path).resolve()))
    if str(plug.name) != "Magical 8bit Plug 2":
        raise ValueError(plug.name)
    bank = {}
    for name, osc, options in [
        ('pulse12','Pulse/Square',dict(duty=12.5)),
        ('pulse25','Pulse/Square',dict(duty=25.)),
        ('square','Pulse/Square',dict(duty=50.)),
        ('triangle','Triangle',{}),
        ('random4','Noise',dict(algorithm='4bit Pure Random')),
        ('long','Noise',dict(algorithm='1bit Long Cycle')),
        ('short','Noise',dict(algorithm='1bit Short Cycle'))]:
        plug.osc_type=osc
        for k,v in options.items():
            setattr(plug,k,v)
        table = {}
        for n in range(24,97):
            raw=plug([(bytes([144,n,127]),0.),(bytes([128,n,0]),1.10)],
                     duration=1.15,sample_rate=44100,reset=True)[0][:44100]
            assert np.std(raw)>.005,(name,n)
            data=np.rint(raw*32767).astype('<i2').tobytes()
            table[n]=base64.b64encode(zlib.compress(data,6)).decode()
        bank[name]=table
        print(name,len(table))
    return bank

if __name__ == '__main__':
    out=Path(sys.argv[2])
    if out.exists(): raise FileExistsError(out)
    bank=capture(sys.argv[1])
    out.write_text(json.dumps(bank,separators=(',',':')),encoding='utf8')
