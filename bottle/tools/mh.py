import json,gzip,numpy as np
A='/tmp/w/n/ara3d-data/package/assets/'
def pack(f):
    b=gzip.decompress(open(A+f,'rb').read());n=int.from_bytes(b[4:8],'little');h=json.loads(b[8:8+n]);o=8+n;o+=(-o)%4
    T={'Uint32Array':'<u4','Uint16Array':'<u2','Uint8Array':'u1','Float32Array':'<f4','Int16Array':'<i2','Int8Array':'i1','Int32Array':'<i4'}
    return h['meta'],{a['name']:np.frombuffer(b,T[a['type']],a['length'],o+a['offset']) for a in h['arrays']}
