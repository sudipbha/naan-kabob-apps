set -e
python3 build.py >/dev/null
rm -rf img; mkdir -p img/modules; cp -a root/. img/; rm -rf img/usr/share img/etc/ssl img/usr/lib/engines-3 img/usr/lib/ossl-modules img/var img/lib/apk
mkdir -p img/proc img/sys img/dev img/tmp img/root img/etc; echo 'root:x:0:0:root:/root:/bin/sh' > img/etc/passwd; echo 'root:x:0:' > img/etc/group; echo '127.0.0.1 localhost dock7' > img/etc/hosts
K=$(ls kern/lib/modules); n=0
for m in packet inet_diag tcp_diag udp_diag af_packet; do f=$(find kern/lib/modules -name "$m.ko*" | head -1); [ -z "$f" ] && continue; n=$((n+1)); case $f in *.gz) gzip -dc $f;; *.zst) zstd -qdc $f;; *.xz) xz -dc $f;; *) cat $f;; esac > img/modules/$n-$m.ko; done
for c in racks doors visitors packets fresh try; do install -m755 $c img/usr/bin/$c; done; install -m755 init img/init; ln -sf micropython img/usr/bin/python 2>/dev/null
python3 cpio.py img | xz --check=crc32 --lzma2=preset=9e,dict=4MiB > initrd.xz
cp kern/boot/vmlinuz-virt vmlinuz; ls -la initrd.xz vmlinuz; ls img/modules
