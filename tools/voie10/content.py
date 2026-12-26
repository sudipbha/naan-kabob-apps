import os
HERE=os.path.dirname(os.path.abspath(__file__)); VOICES=os.environ.get('VOICES','voices')  # folder with the unpacked sherpa-onnx voice downloads
import json
from parse import load
U,E=load(); D=os.path.join(HERE,'../../voie10/content.js')
open(D,'w').write('// Generated from tools/voie10/course.txt by content.py. Edit the course file, not this one.\nexport const UNITS = '+json.dumps(U,ensure_ascii=False,separators=(',',':'))+';\nexport const EARS = '+json.dumps(E,ensure_ascii=False,separators=(',',':'))+';\n')
