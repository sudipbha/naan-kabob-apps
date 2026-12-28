# Writes a folder as an initramfs archive ("newc" cpio) to stdout.
import os,sys,stat
o=sys.stdout.buffer;n=0
def put(name,mode,data=b''):
    global n;n+=1;b=name.encode()+b'\0'
    h=('070701'+'%08X'*13%(n,mode,0,0,1,0,len(data),0,0,0,0,len(b),0)).encode()+b
    o.write(h+b'\0'*(-len(h)%4)+data+b'\0'*(-len(data)%4))
os.chdir(sys.argv[1])
for d,ds,fs in os.walk('.'):
    ds.sort()
    for f in sorted(ds+fs):
        p=os.path.relpath(os.path.join(d,f),'.');s=os.lstat(p)
        if stat.S_ISLNK(s.st_mode): put(p,0o120777,os.readlink(p).encode())
        elif stat.S_ISDIR(s.st_mode): put(p,0o40755)
        else: put(p,0o100000|(s.st_mode&0o777),open(p,'rb').read())
put('TRAILER!!!',0)
